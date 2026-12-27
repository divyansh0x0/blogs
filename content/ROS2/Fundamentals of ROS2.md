# Fundamentals of ROS2

## Definitions

### Node

A node is a process that performs computation. Nodes are combined together into a graph and communicate with one another using streaming topics, RPC services, and parameters.

### Topic

A named bus over which nodes exchange messages. Topics have anonymous publish/subscribe semantics.

### Publisher/Subscriber

A Publisher is an endpoint that broadcasts messages to a specific Topic, while a Subscriber is an endpoint that registers to receive messages on a specific Topic.

![ROS2 Publisher and Subscriber diagram](/public/images/ros2/image1.png)

## ROS2 File System

- **Packages:** Contain the ROS runtime processes (nodes), libraries, configuration files, and resources organized as a single unit. These are the atomic build and release items.
- **Package Manifest:** The package manifest (`package.xml`) contains information about the package, author, dependencies, build configuration, etc.
- **Meta Packages:** A group of packages.
- **Messages:** `.msg` files define the data format sent from one ROS process to another. These are defined in the `msg` folder inside a package.
- **Services:** `.srv` files define request/reply interactions. These are defined in the `srv` folder inside a package.
- **Repositories:** A collection of packages maintained by a VCS.

![ROS2 file system overview](/public/images/ros2/image4.png)

A ROS2 package typically contains the following folders and files:

- `config`: All configurations for ROS2
- `include`: Header files
- `scripts`: Executable Python scripts
- `src`: C++ or Python source code
- `msg`: Message definitions
- `srv`: Service definitions
- `action`: Action definitions
- `package.xml`: Manifest file
- `CMakeLists.xml`: CMake build file for this package

If you learn the five concepts **Node**, **Topic**, **Message**, **Service**, and **Action** well, you've understood about 70% of ROS2. Most other chapters and tools are built around this same core.

![Core ROS2 concepts](/public/images/ros2/image3.png)

## Node

ROS solves tight coupling using **Nodes**. Each node is a small independent program with exactly one responsibility.

For example, one node reads from the camera, one computes the path, and one sends commands to the motors.

**Definition:**

- Is an independent process
- Performs one specific task
- Talks to other nodes through topics, services, actions, or parameters

> **Note:** Never write a single node that does everything. Nodes are like small independent objects in OOP, or microservices in a web-service architecture.

## Topic and Message

Nodes talk to each other using messages that travel through a topic:

- **Topic:** A named channel over which nodes talk to each other.
- One node publishes at one end, and other nodes can listen by subscribing to that channel.
- Every packet of data sent over a topic is called a **message**.

Node(s) act as **Publishers** while other node(s) act as **Subscribers**.

**Notes:**

- Publishers don't wait for subscribers; they just publish data to the topic whether someone receives it or not.
- A topic carries one specific message type. For example, `/image` is always `sensor_msgs/Image`.
- A message is just a data format with a specified set of fields.

**Common mistakes:**

- A topic is not the only method of communication. A topic carries a continuous stream of data, similar to UDP.
- If you want a response (like a TCP request/reply connection), use a **Service**.

## Services

What if we want to read battery voltage, save a map, or perform another task that requires a response? Publishers don't get responses from subscribers, and setting up topics for everything wastes bandwidth because data flows continuously through them.

A **Service** is a two-way communication in which one node (the **client**) sends a **request**, and another node (the **server**) returns a specific **response**.

---

### When to use a Topic vs a Service

| Criterion | A Topic is a good fit if... | A Service is a good fit if... |
| --- | --- | --- |
| **Data type** | It's constantly changing (camera, LiDAR, IMU) | It's only read or executed when needed |
| **Timing pattern** | A continuous, repeating stream | A one-time, request-driven event |
| **Example** | Instantaneous speed, camera image, Odometry | Saving a map, resetting an encoder, reading battery percentage |
| **Expecting a reply** | The Publisher doesn't wait for a reply | The Client waits for a specific Response |

## Actions

What if we want a cancellable process? Suppose we want our robot to run an operation for up to 30 seconds and move on if time is up, or navigate from location A to B and cancel if an obstacle blocks the path. With a service, you can't cancel midway without manually building "actions" inside it.

![ROS2 Action lifecycle](/public/images/ros2/image2.png)

An **Action** is a long-running process with a **GOAL** that:

- Lets you track progress (**FEEDBACK**)
- Can be cancelled if needed
- Returns the final outcome at the end (**RESULT**)

One of the most well-known real-world Actions in ROS2 is `NavigateToPose` in the Nav2 package. Almost every Nav2-based mobile robot uses this Action to move to a target point: the Client says "go here," and the Server reports stages like `Planning… → Moving… → Avoiding Obstacle… → Arrived`.

> **Note:** An important capability that Actions have, and Topics and Services don't, is the ability to **Cancel**. If the robot is moving and a human suddenly steps in front of it, a `Cancel Goal` can be sent immediately and the robot stops. Many early designs forget this and later struggle when adding an emergency stop.

---

### Topic vs Service vs Action

| Criterion | Topic | Service | Action |
| --- | --- | --- | --- |
| **Pattern** | Publish / Subscribe | Request / Response | Goal / Feedback / Result |
| **Duration** | Continuous | Instant and short | Long-running |
| **Progress reporting** | None (it's a stream itself) | None | Yes |
| **Cancellable** | No | No | Yes |
| **Example** | Camera, LiDAR, IMU | Reset, Save, Calibrate | Navigate, Pick Object |
| **Best suited for** | Sensors and data streams | Instant operations and settings | Long-running robotic tasks |

## Parameters - Tuning Behaviour

In firmware, we often add settings. For a wheeled robot, that might be maximum speed, maximum acceleration, etc. Changing these shouldn't require reprogramming the firmware.

**Parameters** are used for this. A parameter is an adjustable value that controls a node's behaviour without changing the code. These are typically stored in a YAML file.

A parameter carries a fixed value that does not change continuously throughout the program (unlike a topic stream or an action).

## Launch Files

Running each node one by one is tedious and can be replaced with a **launch file**. You run a single launch file, and it starts all the required nodes.

A launch file is a Python file that specifies:

- Which nodes run
- Parameters for each node
- Order and conditions for running each node
- Conditional logic (non-linear execution)
- Command-line input arguments
- Which tools to launch, such as RViz and Gazebo

---

## Folder Structure of a Professional ROS2 Project

```text
my_robot/
├── launch/
│   ├── robot.launch.py
│   ├── simulation.launch.py
│   └── navigation.launch.py
├── config/
│   ├── controller.yaml
│   ├── nav2.yaml
│   └── camera.yaml
├── urdf/
├── rviz/
├── worlds/
├── src/
└── package.xml
```

---

## ROS2 Workspaces

A workspace is the main folder that holds all of a project's ROS packages, build files, and final outputs. Each independent project has its own workspace:

```text
project_ws/
├── src/
├── build/
├── install/
└── log/
```

For example, in "KhojoDrone", `pico_ws` was our workspace.

| Folder | Who creates it? | Role | How much do you edit it by hand? |
| --- | --- | --- | --- |
| `src/` | You (with `mkdir`) | Home of all your code; each package is a subfolder here | Almost always (95% of your work happens here) |
| `build/` | Generated by `colcon build` | Temporary compilation files | Almost never |
| `install/` | Generated by `colcon build` | Final, runnable version of the project after building | Only for sourcing |
| `log/` | Generated by `colcon build` | Reports from every build and run | Only when debugging a build error |
