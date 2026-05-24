import RPi.GPIO as GPIO
import time
import os

PIR_PIN = 14
DIST_TRIG = 23
DIST_ECHO = 24
LIGHT_PIN = 18

GPIO.setmode(GPIO.BCM)
GPIO.setup(PIR_PIN, GPIO.IN)

def turn_on_display():
    os.system("vcgencmd display_power 1") 

def turn_off_display():
    os.system("vcgencmd display_power 0")

try:
    time.sleep(2)
    
    while True:
        if GPIO.input(PIR_PIN):
            turn_on_display()
            time.sleep(60)
        else:
            turn_off_display()
            time.sleep(0.5)

except KeyboardInterrupt:
    GPIO.cleanup()