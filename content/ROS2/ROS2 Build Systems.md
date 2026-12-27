ROS 2's build stack has four main components — `colcon`, `ament`, `CMake`, and `setuptools` — each operating at a different level. Rather than four competing build systems, it consists of one workspace build tool (`colcon`), one ROS 2 integration layer (`ament`), and two underlying build engines (`CMake` and `setuptools`). Together, they give ROS 2 three package build types: `cmake`, `ament_cmake`, and `ament_python`.

# CMake

CMake is an open-source, cross-platform family of tools designed to build, test, and package software. CMake gives you control of the software compilation process using simple, independent configuration files. Unlike many cross-platform systems, CMake is designed to be used in conjunction with the native build environment.

It parses declarative `CMakeLists.txt` specifications and emits native build scripts (GNU Make, Ninja) to drive compilers and linkers.

# setuptools

`setuptools` is Python's standard build and packaging system that reads `setup.py` and `setup.cfg` to package, install, and expose Python modules and executable entry points.

You might think why not use CMake for this purpose, but Python does not require a compiler and is machine-independent. We can install the Python files directly as site-packages instead of invoking a C/C++ toolchain. Beyond copying files, `setuptools` also generates small runnable launcher scripts so ROS 2 can execute Python nodes directly, and places package metadata where ROS 2 expects to find it.

That said, ROS 2 still uses CMake for Python whenever a package mixes C++ and Python together or defines custom ROS messages, because `setuptools` cannot handle C++ compilation.

# Ament

Ament (short for 'amentum' in Latin) is a play on ROS 1's `catkin`. It is ROS 2's package-level build system and tooling ecosystem. It is a collection of CMake helpers, Python conventions, environment hook generators, linters, and resource indexing tools that turn a standard package into a ROS 2-compatible package after building.

It is implemented as `ament_cmake` on top of `CMake` for C++ and `ament_python` on top of `setuptools` for Python. On the C++ side, `ament_cmake` actively plugs into CMake to handle ROS-specific build steps and indexing. On the Python side, `ament_python` is passive — `setuptools` never actually runs any `ament` code, it simply places the package's files and a small marker file into the directory layout that ROS 2 expects.

It is possible to skip `ament` altogether (for example, using plain `cmake` for a pure C++ library). Even without `ament`, `colcon` still wires up basic workspace paths so other packages can find and link against it. What you lose by skipping `ament` is ROS-specific build helpers and package indexing — without indexing, you have to use the exact path of the compiled executable to run your node, whereas `ament` lets you run `ros2 run my_package node` directly from the terminal after sourcing `install/setup.bash`.

The files inside the `install` folder are populated by multiple tools rather than just `ament_cmake`. `colcon` generates the top-level workspace setup scripts (like `install/setup.bash`), `setuptools` installs Python modules and scripts for `ament_python` packages, plain `CMake` installs binaries and libraries for non-ROS C++ packages, and `ament_cmake` only generates the ROS-specific extras (such as package index entries and per-package environment setup) for `ament_cmake` packages.

# Colcon

`colcon` is a build-system-agnostic workspace build tool (not a build system itself) that discovers multiple packages and resolves their build-time dependency graph — the order in which packages must be compiled and installed so that each package has all of its dependencies already built before it builds. It only manages building and installing the workspace; it does not handle runtime execution or keeping nodes running.

It invokes each package's build system individually and generates the workspace-level setup scripts. You can use any combination of `ament_cmake`, `cmake`, and `ament_python` in the same workspace for different packages, and `colcon` will invoke each build system in the right order by simply running `colcon build`.