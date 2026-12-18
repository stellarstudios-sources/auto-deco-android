cmake_minimum_required(VERSION 3.21)
set(CMAKE_CXX_STANDARD 20)
set(CMAKE_CXX_STANDARD_REQUIRED ON)
set(CMAKE_OSX_ARCHITECTURES "arm64;x86_64")
set(CMAKE_CXX_VISIBILITY_PRESET hidden)
project(AutoDeco VERSION 2.0.0)

add_library(${PROJECT_NAME} SHARED src/main.cpp)

if (NOT DEFINED ENV{GEODE_SDK})
    message(FATAL_ERROR "Set the GEODE_SDK environment variable first")
endif()
set(CPM_fmt_SOURCE "${CMAKE_CURRENT_SOURCE_DIR}/../fmt" CACHE PATH "Local fmt source" FORCE)
add_subdirectory($ENV{GEODE_SDK} ${CMAKE_CURRENT_BINARY_DIR}/geode)

# QuickJS runs engine.js, the theme engine taken from the HTML app. Pin a tag you have checked.
CPMAddPackage(
    NAME quickjs
    GITHUB_REPOSITORY quickjs-ng/quickjs
    GIT_TAG v0.10.1
    OPTIONS "BUILD_EXAMPLES OFF" "BUILD_CLI_STATIC OFF" "BUILD_QJS_LIBC OFF"
)
target_link_libraries(${PROJECT_NAME} qjs)

setup_geode_mod(${PROJECT_NAME})
