export default {
  hook: 'Your code turns on lights, spins motors and makes sensors talk.',
  start: [
    ['List the inputs, outputs and power source', 'Something that runs on a battery is designed very differently from something that stays plugged in.'],
    ['Pick a board with plenty of examples', 'ESP32 or Arduino are safe bets, because someone has already asked about your problem.'],
    ['Blink an LED', 'It seems trivial, but once it blinks you know the cable, board and toolchain all work.'],
    ['Test each part by itself', 'Write a tiny program per sensor, so it\'s easy to see which one is acting up.'],
    ['Put it together bit by bit', 'If it suddenly breaks, it was most likely the last thing you added.'],
    ['Leave it running overnight', 'Some bugs only show up after hours of running, and those are the worst ones.'],
  ],
  tips: [
    'Check the voltage before you connect anything, because 5 V can kill a 3.3 V part instantly.',
    'If the thing acts weird, wiggle the wires before you spend an hour hunting for a bug in the code.',
    'Buy more parts than you need, because one or two are going to burn out.',
  ],
  stages: [
    {
      title: 'C & electronics',
      quest: 'Turn on an LED with a button and write the debounce yourself, so one press isn\'t read as several.',
      topics: {
        'Bahasa C': ['The C language', 'You\'ll get close to pointers, structs and memory layout, because every byte counts here.'],
        'Operasi bit': ['Bit operations', 'Set a bit with r |= (1<<n), clear it with r &= ~(1<<n), toggle with r ^= (1<<n) and check with r & (1<<n).'],
        'Rumus listrik dasar': ['Basic electricity', 'Knowing V = I × R and P = V × I gets you far, and always check whether a part runs on 3.3 V or 5 V.'],
        'Komponen & alat ukur': ['Parts & measuring tools', 'Meet resistors, capacitors, transistors and the multimeter, which you\'ll use to check connections all the time.'],
        'Stack, heap, volatile': ['Stack, heap, volatile', 'Understand why firmware rarely uses malloc, and why a variable changed by an interrupt has to be volatile.'],
      },
    },
    {
      title: 'Microcontrollers',
      quest: 'Read a sensor with timers and interrupts until your program doesn\'t need delay() at all.',
      topics: {
        'GPIO, ADC, PWM': ['GPIO, ADC, PWM', 'With these three you can read buttons, measure analog sensors and control brightness or motor speed.'],
        'Timer & interrupt': ['Timers & interrupts', 'Keep interrupts as short as possible. Set a flag there and do the work in the main loop.'],
        'Membaca datasheet': ['Reading datasheets', 'They\'re overwhelming at first, but every answer about pins, registers and electrical limits is in there.'],
        'Register-level coding': ['Register-level coding', 'Write to registers directly now and then, so you understand what the HAL does for you.'],
        'Arsitektur MCU': ['MCU architecture', 'Most boards use ARM Cortex-M, with RISC-V showing up more often. Learn about clocks, flash and SRAM too.'],
      },
    },
    {
      title: 'Communication',
      quest: 'Connect an I2C sensor and an SPI display, then look at the signals on a logic analyzer.',
      topics: {
        'UART, I2C, SPI': ['UART, I2C, SPI', 'UART uses TX and RX, I2C uses SDA and SCL with addresses, and SPI uses MOSI, MISO, SCK and CS and is the fastest.'],
        'Debug sinyal': ['Debugging signals', 'When two chips refuse to talk, a logic analyzer shows you what\'s really going over the wire.'],
        'Wi-Fi & Bluetooth LE': ['Wi-Fi & Bluetooth LE', 'The connection will drop at some point, so plan how to reconnect and watch how much power it uses.'],
        'MQTT': ['MQTT', 'Your device publishes to a topic, and the last will lets others know if it suddenly disappears.'],
        'CAN & Modbus': ['CAN & Modbus', 'CAN is common in cars, and you\'ll still find Modbus in plenty of factories.'],
      },
    },
    {
      title: 'RTOS & reliability',
      desc: 'Your device will be left alone for months, so it has to look after itself.',
      quest: 'Create three tasks in FreeRTOS, cause a deadlock on purpose, then work out how to fix it.',
      topics: {
        'Konsep RTOS': ['RTOS concepts', 'Learn tasks, priorities, queues and mutexes, and why an important task can end up waiting for an unimportant one.'],
        'Watchdog & recovery': ['Watchdog & recovery', 'A watchdog restarts the device when it hangs, so save the last state and carry on from there.'],
        'Manajemen daya': ['Power management', 'Put the device to sleep when it\'s idle, then measure the current to work out how long the battery lasts.'],
        'Debugging on-chip': ['Debugging on-chip', 'With JTAG or SWD you can pause the program midway and see why it hit a hard fault.'],
        'Testing hardware': ['Testing hardware', 'You can test the logic on your laptop, and the rest on real hardware that\'s hooked up.'],
      },
    },
    {
      title: 'From prototype to product',
      quest: 'Add over-the-air updates, then pull the power halfway through and make sure the device still boots.',
      topics: {
        'OTA update': ['OTA updates', 'Keep two partitions so the device can go back to the old version if an update fails.'],
        'Keamanan IoT': ['IoT security', 'Give each device its own key and password, and make sure it only runs firmware that came from you.'],
        'Backend IoT': ['IoT backend', 'The data goes into a time-series database, and you\'ll want a dashboard showing which devices are down.'],
        'PCB & manufaktur': ['PCB & manufacturing', 'Once the breadboard works, move on to the schematic and layout, then look into radio certification.'],
        'Edge AI': ['Edge AI', 'Small models can run right on the device, if they fit in a few hundred kilobytes of memory.'],
      },
    },
  ],
  ai: {
    give: ['Driver skeletons', 'Explaining registers and errors', 'Scripts for sensor data'],
    keep: ['Checking pins and voltage against the datasheet', 'Measuring signals on the real thing', 'Making sure the device is safe'],
  },
  boss: {
    title: 'An outdoor sensor that lasts 30 days',
    desc: 'Leave it outside on a battery for a month and see if it\'s still sending data.',
    req: [
      'Battery life calculated, then proven',
      'No data lost when the network drops',
      'Updates fall back to the old version when they fail',
      'You get notified when the device dies',
    ],
  },
}
