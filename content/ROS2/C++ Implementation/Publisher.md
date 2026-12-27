This is an example publisher for `mpu6050`. We used ros2's built in sensor_msgs package for the message structure.

`mpu6050.hpp`:
```cpp
//
// Created by divyansh on 12/27/26.
//

#ifndef BIPED_WS_MPU6050_H
#define BIPED_WS_MPU6050_H
#include "rclcpp/rclcpp.hpp"
#include "sensor_msgs/msg/imu.hpp"
namespace biped::hardware {
    class MPU6050Node : public rclcpp::Node {
        float ax{0.0f};
        float ay{0.0f};
        float az{9.81f};
        float gx{0.0f};
        float gy{0.0f};
        float gz{0.0f};
        void publish();
        rclcpp::Publisher<sensor_msgs::msg::Imu>::SharedPtr mpu_pub_;
        rclcpp::TimerBase::SharedPtr timer_;
    public:
        MPU6050Node();

    };
}
#endif //BIPED_WS_MPU6050_H
```


`mpu6050.cpp`:
```cpp
//
// Created by divyansh on 12/27/26.
//

#include "biped_hardware/mpu6050.hpp"
#include <chrono>
#include <cmath>
using namespace std::chrono_literals;
namespace biped::hardware {
    MPU6050Node::MPU6050Node(): Node("mpu6050") {
        mpu_pub_ = this->create_publisher<sensor_msgs::msg::Imu>("/imu/data", 10);
        timer_ = this->create_wall_timer(20ms, [this]{publish();});
    }

    void MPU6050Node::publish() {
        auto msg = sensor_msgs::msg::Imu();
        msg.header.stamp = this->get_clock()->now();
        msg.header.frame_id = "mpu_location";
        msg.orientation_covariance[0] = -1.0;
        
        msg.linear_acceleration.x = ax;
        msg.linear_acceleration.y = ay;
        msg.linear_acceleration.z = 9.81 * sin(this->now().seconds());
        msg.angular_velocity.x = gx;
        msg.angular_velocity.y = gy;
        msg.angular_velocity.z = gz;
        mpu_pub_->publish(msg);
    }
}
```

`main.cpp`:
```cpp

int main(int argc, char *argv[]) {
    rclcpp::init(argc, argv);
    rclcpp::spin(std::make_shared<biped::hardware::MPU6050Node>());
    rclcpp::shutdown();
    return 0;
}
```
