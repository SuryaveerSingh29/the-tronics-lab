---
title: "Arduino Distance Measurement cms "
description: >-
  Measure distance with an ultrasonic sensor and show the reading on the serial
  monitor.
difficulty: Beginner
estimatedTime: About 1 hour (estimate)
estimatedBudget: To be confirmed
thumbnailAlt: Placeholder image for the Arduino distance measurement project
requiredComponents:
  - hc-sr04-ultrasonic-sensor
workingPrinciple: >-
  Sound travels at a known speed, so distance equals travel time multiplied by
  that speed, divided by two for the round trip.
wiringInstructions:
  - >-
    Sample wiring, confirm against your sensor's datasheet and your board's
    voltage before connecting.
  - Sensor VCC to the Arduino 5V pin.
  - Sensor GND to an Arduino GND pin.
  - Sensor Trig to digital pin 9.
  - Sensor Echo to digital pin 10.
steps:
  - title: Gather the parts
    text: >-
      Collect an Arduino board, the HC-SR04 sensor, a breadboard and jumper
      wires.
  - title: Connect the sensor
    text: >-
      Follow the wiring instructions above, then check each connection before
      powering the board.
  - title: Upload the sketch
    text: >-
      Paste the sample code into the Arduino IDE, select your board and port,
      then upload.
  - title: Open the serial monitor
    text: >-
      Set the baud rate to match the sketch and move your hand in front of the
      sensor.
sourceLanguage: cpp
sourceCode: >
  // UNTESTED SAMPLE. Verify the pins and logic on real hardware before
  publishing.

  const int trigPin = 9;

  const int echoPin = 10;


  void setup() {
    Serial.begin(9600);
    pinMode(trigPin, OUTPUT);
    pinMode(echoPin, INPUT);
  }


  void loop() {
    digitalWrite(trigPin, LOW);
    delayMicroseconds(2);
    digitalWrite(trigPin, HIGH);
    delayMicroseconds(10);
    digitalWrite(trigPin, LOW);

    long duration = pulseIn(echoPin, HIGH, 30000);
    float distanceCm = duration * 0.0343 / 2;

    Serial.println(distanceCm);
    delay(250);
  }
expectedOutput: A distance value printed to the serial monitor every fraction of a second.
troubleshooting:
  - problem: The reading is always 0
    solution: >-
      Check that Trig and Echo are not swapped and that the sensor has power and
      ground. Sample advice, to be verified.
  - problem: Readings jump around
    solution: >-
      Make sure the sensor faces a flat surface and nothing else is close to it.
      Sample advice, to be verified.
needsVerification: true
draft: false
publishedAt: 2026-11-24
---
> **Sample content. Needs technical verification.** Wiring and code are not yet included and must be tested on real hardware before publishing.

This beginner project introduces digital input and output and how to turn a time measurement into a distance.
