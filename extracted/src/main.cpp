
// Auto Deco - Geode 6.1.0 compatible popup implementation

#include <Geode/Geode.hpp>
#include <Geode/modify/EditorUI.hpp>
#include <Geode/ui/Popup.hpp>
#include <quickjs.h>
#include <sstream>
#include <unordered_map>
#include <algorithm>
#include <cmath>

using namespace geode::prelude;

struct Opts {
    int theme = 0, intensity = 50, boost = 35, elay = 0, bgd = 60;
    bool bg = true, fill = true, trg = true, keep = false, glow = true;

    std::string json() const {
        return fmt::format(
            R"({{"theme":{},"intensity":{},"boost":{},"elay":{},"bgd":{:.2f},"bg":{},"fill":{},"trg":{},"keep":{},"glow":{}}})",
            theme, intensity, boost, elay, bgd / 100.0,
            bg, fill, trg, keep, glow
        );
    }
};

static Opts g_opts;

// ---------- JavaScript engine ----------

class Engine {
    JSRuntime* m_rt = nullptr;
    JSContext* m_ctx = nullptr;
    std::string m_err;

    std::string text(JSValue v) {
        size_t n = 0;
        char const* s = JS_ToCStringLen(m_ctx, &n, v);
        std::string out = s ? std::string(s, n) : "";
        if (s) JS_FreeCString(m_ctx, s);
        return out;
    }

public:
    static Engine& get() {
        static Engine e;
        return e;
    }

    Engine() {
        m_rt = JS_NewRuntime();
        if (!m_rt) {
            m_err = "QuickJS runtime creation failed";
            return;
        }

        JS_SetMaxStackSize(m_rt, 1 << 20);
        m_ctx = JS_NewContext(m_rt);

        if (!m_ctx) {
            m_err = "QuickJS context creation failed";
            return;
        }

        auto src = file::readString(
            Mod::get()->getResourcesDir() / "engine.js"
        );

        if (!src) {
            m_err = "engine.js is missing";
            return;
        }

        auto const& code = src.unwrap();

        JSValue v = JS_Eval(
            m_ctx,
            code.c_str(),
            code.size(),
            "engine.js",
            JS_EVAL_TYPE_GLOBAL
        );

        if (JS_IsException(v)) {
            JSValue e = JS_GetException(m_ctx);
            m_err = text(e);
            JS_FreeValue(m_ctx, e);
        }

        JS_FreeValue(m_ctx, v);
    }

    std::string call(
        char const* fn,
        std::string const& a = "",
        std::string const& b = ""
    ) {
        if (!m_err.empty())
            return "ERR\n" + m_err;

        if (!m_ctx)
            return "ERR\nQuickJS context unavailable";

        JSValue g = JS_GetGlobalObject(m_ctx);
        JSValue ad = JS_GetPropertyStr(m_ctx, g, "AD");
        JSValue f = JS_GetPropertyStr(m_ctx, ad, fn);

        JSValue args[2] = {
            JS_NewStringLen(m_ctx, a.data(), a.size()),
            JS_NewStringLen(m_ctx, b.data(), b.size())
        };

        JSValue r = JS_Call(m_ctx, f, ad, 2, args);

        std::string out;

        if (JS_IsException(r)) {
            JSValue e = JS_GetException(m_ctx);
            out = "ERR\n" + text(e);
            JS_FreeValue(m_ctx, e);
        }
        else {
            out = text(r);
        }

        JS_FreeValue(m_ctx, r);
        JS_FreeValue(m_ctx, args[0]);
        JS_FreeValue(m_ctx, args[1]);
        JS_FreeValue(m_ctx, f);
        JS_FreeValue(m_ctx, ad);
        JS_FreeValue(m_ctx, g);

        return out;
    }
};

struct Theme {
    std::string name;
    ccColor4F col[5];
};

static ccColor4F hexColor(std::string const& h) {
    auto v = [&](int i) {
        return std::stoi(h.substr(i, 2), nullptr, 16) / 255.f;
    };

    return { v(1), v(3), v(5), 1.f };
}

static std::vector<Theme>& themes() {
    static std::vector<Theme> list;

    if (!list.empty())
        return list;

    std::istringstream in(Engine::get().call("themes"));
    std::string line;

    while (std::getline(in, line)) {
        std::vector<std::string> f;
        std::istringstream ls(line);
        std::string p;

        while (std::getline(ls, p, '|'))
            f.push_back(p);

        if (f.size() < 6)
            continue;

        Theme t;
        t.name = f[0];

        for (int i = 0; i < 5; i++)
            t.col[i] = hexColor(f[i + 1]);

        list.push_back(t);
    }

    return list;
}

// ---------- Apply decoration ----------

static void applyDeco(Opts const& o) {
    auto ui = EditorUI::get();
    if (!ui)
        return;

    auto lel = ui->m_editorLayer;
    if (!lel || !lel->m_level)
        return;

    std::string raw = lel->getLevelString();

    if (raw.rfind("H4sI", 0) == 0)
        raw = ZipUtils::decompressString(raw, false, 0);

    file::writeString(
        Mod::get()->getSaveDir() / "last-level-backup.txt",
        raw
    );

    auto res = Engine::get().call("convert", raw, o.json());

    auto a = res.find('\n');
    auto b = res.find('\n', a == std::string::npos ? a : a + 1);

    if (a == std::string::npos ||
        b == std::string::npos ||
        res.substr(0, a) != "OK") {
        FLAlertLayer::create(
            "Auto Deco",
            a == std::string::npos ? res : res.substr(a + 1),
            "OK"
        )->show();
        return;
    }

    lel->m_level->m_levelString =
        ZipUtils::compressString(res.substr(b + 1), false, 0, 0);

    CCDirector::get()->replaceScene(
        CCTransitionFade::create(
            0.5f,
            LevelEditorLayer::scene(lel->m_level, false)
        )
    );
}

// ---------- Popup ----------

class DecoPopup : public Popup {
    Opts m_o;
    int m_page = 0;

    CCDrawNode* m_view = nullptr;
    CCLabelBMFont* m_pageLbl = nullptr;
    CCLabelBMFont* m_note = nullptr;

    std::vector<CCNode*> m_themeBtns;
    std::unordered_map<int, CCLabelBMFont*> m_vals;

    static constexpr int PER = 12;

    CCLabelBMFont* label(std::string const& t, float s) {
        auto l = CCLabelBMFont::create(t.c_str(), "bigFont.fnt");
        l->setScale(s);
        return l;
    }

    void toggleRow(
        char const* name,
        bool v,
        SEL_MenuHandler cb,
        int tag,
        float y
    ) {
        auto l = label(name, .4f);
        l->setAnchorPoint({0, .5f});

        m_buttonMenu->addChildAtPosition(
            l, Anchor::BottomLeft, {262, y}
        );

        auto t = CCMenuItemToggler::createWithStandardSprites(
            this, cb, .55f
        );

        t->setTag(tag);
        t->toggle(v);

        m_buttonMenu->addChildAtPosition(
            t, Anchor::BottomLeft, {430, y}
        );
    }

    void stepRow(char const* name, int tag, float y) {
        auto l = label(name, .4f);
        l->setAnchorPoint({0, .5f});

        m_buttonMenu->addChildAtPosition(
            l, Anchor::BottomLeft, {262, y}
        );

        for (int d : {-1, 1}) {
            auto b = CCMenuItemSpriteExtra::create(
                ButtonSprite::create(
                    d < 0 ? "-" : "+",
                    20,
                    true,
                    "bigFont.fnt",
                    "GJ_button_04.png",
                    20.f,
                    .5f
                ),
                this,
                menu_selector(DecoPopup::onStep)
            );

            b->setTag(tag * 10 + (d < 0 ? 0 : 1));

            m_buttonMenu->addChildAtPosition(
                b,
                Anchor::BottomLeft,
                {d < 0 ? 372.f : 424.f, y}
            );
        }

        auto v = label("", .4f);
        m_vals[tag] = v;

        m_buttonMenu->addChildAtPosition(
            v, Anchor::BottomLeft, {398, y}
        );
    }

    int& stepVal(int tag) {
        return tag == 1 ? m_o.bgd :
               tag == 2 ? m_o.intensity :
               tag == 3 ? m_o.boost :
                          m_o.elay;
    }

    void showVals() {
        for (auto& [t, l] : m_vals)
            l->setString(std::to_string(stepVal(t)).c_str());
    }

    void showThemes() {
        for (auto n : m_themeBtns)
            n->removeFromParent();

        m_themeBtns.clear();

        auto& T = themes();

        for (int i = 0; i < PER; i++) {
            int idx = m_page * PER + i;

            if (idx >= static_cast<int>(T.size()))
                break;

            bool sel = idx == m_o.theme;

            auto spr = ButtonSprite::create(
                T[idx].name.c_str(),
                70,
                true,
                "bigFont.fnt",
                sel ? "GJ_button_01.png" : "GJ_button_04.png",
                22.f,
                .4f
            );

            auto b = CCMenuItemSpriteExtra::create(
                spr,
                this,
                menu_selector(DecoPopup::onTheme)
            );

            b->setTag(idx);

            m_buttonMenu->addChildAtPosition(
                b,
                Anchor::BottomLeft,
                {52.f + (i % 3) * 76, 236.f - (i / 3) * 27}
            );

            m_themeBtns.push_back(b);
        }

        int pages = std::max(
            1,
            static_cast<int>((T.size() + PER - 1) / PER)
        );

        m_pageLbl->setString(
            fmt::format("{}/{}", m_page + 1, pages).c_str()
        );
    }

    void onTheme(CCObject* s) {
        m_o.theme = static_cast<CCNode*>(s)->getTag();
        showThemes();
    }

    void onPage(CCObject* s) {
        int n = std::max(
            1,
            static_cast<int>((themes().size() + PER - 1) / PER)
        );

        m_page = (
            m_page + static_cast<CCNode*>(s)->getTag() + n
        ) % n;

        showThemes();
    }

    void onFlag(CCObject* s) {
        auto t = static_cast<CCMenuItemToggler*>(s);
        bool v = !t->isToggled();

        switch (t->getTag()) {
            case 1: m_o.bg = v; break;
            case 2: m_o.glow = v; break;
            case 3: m_o.fill = v; break;
            case 4: m_o.trg = v; break;
            case 5: m_o.keep = v; break;
        }
    }

    void onStep(CCObject* s) {
        int tag = static_cast<CCNode*>(s)->getTag();
        int id = tag / 10;
        int up = tag % 10 ? 1 : -1;

        int step = id == 3 ? 5 : id == 4 ? 1 : 10;
        int lo = id == 1 ? 10 : 0;
        int hi = id == 4 ? 5 : 100;

        stepVal(id) = std::clamp(
            stepVal(id) + up * step,
            lo,
            hi
        );

        showVals();
    }

    void onPreview(CCObject*) {
        if (!m_view)
            return;

        m_view->clear();

        std::istringstream in(
            Engine::get().call("preview", m_o.json())
        );

        std::string line;
        std::getline(in, line);

        if (line != "OK") {
            m_note->setString("Preview failed");
            return;
        }

        std::unordered_map<int, ccColor4F> col;

        float k = .55f;
        float ox = 6.f;
        float oy = 4.f;

        while (std::getline(in, line)) {
            std::istringstream ls(line);
            char t;
            ls >> t;

            if (t == 'C') {
                int ch;
                float r, g, b, a;
                ls >> ch >> r >> g >> b >> a;

                col[ch] = {
                    r / 255,
                    g / 255,
                    b / 255,
                    a
                };

                continue;
            }

            int id, ch;
            float x, y, sx, sy, rot;

            ls >> id >> x >> y >> sx >> sy >> rot >> ch;

            float w = 30 * sx * k;
            float h = 30 * sy * k;

            if (w > 150 || h > 150)
                continue;

            CCPoint c = {
                ox + (x + 20) * k,
                oy + (y + 20) * k
            };

            if (c.x < 0 || c.y < 0 || c.x > 230 || c.y > 100)
                continue;

            auto f = col.count(ch)
                ? col[ch]
                : ccColor4F{.5f, .5f, .5f, 1};

            f.a *= .95f;

            float r = rot * M_PI / 180;
            float cs = cosf(r);
            float sn = sinf(r);

            auto P = [&](float px, float py) {
                return CCPoint(
                    c.x + px * cs + py * sn,
                    c.y - px * sn + py * cs
                );
            };

            if (id == 8 || id == 1889) {
                CCPoint v[3] = {
                    P(-w / 2, -h / 2),
                    P(w / 2, -h / 2),
                    P(0, h / 2)
                };

                m_view->drawPolygon(v, 3, f, 0, f);
            }
            else {
                CCPoint v[4] = {
                    P(-w / 2, -h / 2),
                    P(w / 2, -h / 2),
                    P(w / 2, h / 2),
                    P(-w / 2, h / 2)
                };

                m_view->drawPolygon(v, 4, f, 0, f);
            }
        }

        if (!themes().empty() &&
            m_o.theme >= 0 &&
            m_o.theme < static_cast<int>(themes().size())) {
            m_note->setString(themes()[m_o.theme].name.c_str());
        }
    }

    void onApply(CCObject*) {
        g_opts = m_o;
        auto o = m_o;

        createQuickPopup(
            "Apply theme",
            "This rewrites the open level with the theme and reloads the editor.\nA backup is kept in the mod's save folder.",
            "Cancel",
            "Apply",
            [o](auto, bool yes) {
                if (yes)
                    applyDeco(o);
            }
        );
    }

protected:
    bool setup() {
        m_o = g_opts;

        setTitle("Auto Deco");

        m_pageLbl = label("", .4f);

        m_buttonMenu->addChildAtPosition(
            m_pageLbl, Anchor::BottomLeft, {130, 118}
        );

        for (int d : {-1, 1}) {
            auto b = CCMenuItemSpriteExtra::create(
                ButtonSprite::create(
                    d < 0 ? "<" : ">",
                    20,
                    true,
                    "bigFont.fnt",
                    "GJ_button_04.png",
                    20.f,
                    .5f
                ),
                this,
                menu_selector(DecoPopup::onPage)
            );

            b->setTag(d);

            m_buttonMenu->addChildAtPosition(
                b,
                Anchor::BottomLeft,
                {d < 0 ? 90.f : 170.f, 118.f}
            );
        }

        auto bg = CCScale9Sprite::create(
            "square02b_001.png",
            {0, 0, 80, 80}
        );

        bg->setContentSize({232, 104});
        bg->setColor({20, 20, 30});
        bg->setOpacity(160);

        m_buttonMenu->addChildAtPosition(
            bg, Anchor::BottomLeft, {130, 62}
        );

        m_view = CCDrawNode::create();
        m_view->setPosition({14, 10});
        m_mainLayer->addChild(m_view, 5);

        m_note = label("", .35f);

        m_buttonMenu->addChildAtPosition(
            m_note, Anchor::BottomLeft, {130, 8}
        );

        toggleRow("Background", m_o.bg, menu_selector(DecoPopup::onFlag), 1, 236);
        stepRow("Bg density", 1, 212);
        stepRow("Detail", 2, 188);
        stepRow("Boost", 3, 164);
        toggleRow("Glow", m_o.glow, menu_selector(DecoPopup::onFlag), 2, 140);
        toggleRow("Fill gaps", m_o.fill, menu_selector(DecoPopup::onFlag), 3, 116);
        toggleRow("Triggers", m_o.trg, menu_selector(DecoPopup::onFlag), 4, 92);
        toggleRow("Keep blocks", m_o.keep, menu_selector(DecoPopup::onFlag), 5, 68);
        stepRow("Layer", 4, 44);

        auto pv = CCMenuItemSpriteExtra::create(
            ButtonSprite::create(
                "Preview", 70, true, "goldFont.fnt",
                "GJ_button_02.png", 24.f, .6f
            ),
            this,
            menu_selector(DecoPopup::onPreview)
        );

        auto ap = CCMenuItemSpriteExtra::create(
            ButtonSprite::create(
                "Apply", 70, true, "goldFont.fnt",
                "GJ_button_01.png", 24.f, .6f
            ),
            this,
            menu_selector(DecoPopup::onApply)
        );

        m_buttonMenu->addChildAtPosition(
            pv, Anchor::BottomLeft, {370, 14}
        );

        m_buttonMenu->addChildAtPosition(
            ap, Anchor::BottomLeft, {430, 14}
        );

        m_page = m_o.theme / PER;

        showThemes();
        showVals();
        onPreview(nullptr);

        return true;
    }

public:
    static DecoPopup* create() {
        auto r = new DecoPopup;

        if (r->init(470.f, 290.f) && r->setup()) {
            r->autorelease();
            return r;
        }

        delete r;
        return nullptr;
    }
};

// ---------- Editor button ----------

static CCNode* themeCircle() {
    auto& T = themes();

    if (T.empty())
        return CCNode::create();

    auto const& t = T[
        std::min<size_t>(g_opts.theme, T.size() - 1)
    ];

    auto n = CCNode::create();
    n->setContentSize({36, 36});

    auto d = CCDrawNode::create();

    d->drawDot({18, 18}, 18, t.col[1]);
    d->drawDot({18, 18}, 15, t.col[0]);

    CCPoint dia[4] = {
        {18, 27}, {27, 18}, {18, 9}, {9, 18}
    };

    d->drawPolygon(dia, 4, t.col[1], 0, t.col[1]);

    CCPoint in[4] = {
        {18, 22}, {22, 18}, {18, 14}, {14, 18}
    };

    d->drawPolygon(in, 4, t.col[4], 0, t.col[4]);

    n->addChild(d);
    return n;
}

class $modify(AutoDecoUI, EditorUI) {
    bool init(LevelEditorLayer* lel) {
        if (!EditorUI::init(lel))
            return false;

        auto menu = CCMenu::create();
        menu->setPosition({0, 0});

        auto btn = CCMenuItemSpriteExtra::create(
            themeCircle(),
            this,
            menu_selector(AutoDecoUI::onAutoDeco)
        );

        auto win = CCDirector::get()->getWinSize();

        btn->setPosition({
            28.f,
            win.height - 78.f
        });

        menu->addChild(btn);
        this->addChild(menu, 100);

        return true;
    }

    void onAutoDeco(CCObject*) {
        if (auto p = DecoPopup::create())
            p->show();
    }
};
