export AllGcodesDate = new Date(2026, 11, 4, 15, 53, 19);
export default const AllGcodes = {
  "ABORT": [
    {
      "brief": "Aborts the calibration process, discarding the current results. This command is only available during drift calibration.",
      "codes": [
        "ABORT"
      ],
      "id": "Klipper.ABORT[0]",
      "parameters": [],
      "related": [],
      "source": "Klipper",
      "title": "[temperature_probe]",
      "url": "https://www.klipper3d.org/G-Codes.html#abort"
    }
  ],
  "ACCELEROMETER_DEBUG_READ": [
    {
      "brief": "queries ADXL345 register \"register\" (e.g. 44 or 0x2C). Can be useful for debugging purposes.",
      "codes": [
        "ACCELEROMETER_DEBUG_READ"
      ],
      "id": "Klipper.ACCELEROMETER_DEBUG_READ[0]",
      "parameters": [
        {
          "description": "",
          "label": "[CHIP=<config_name>]",
          "optional": true,
          "tag": "CHIP",
          "values": []
        },
        {
          "description": "",
          "label": "REG=<register>",
          "optional": false,
          "tag": "REG",
          "values": []
        }
      ],
      "related": [],
      "source": "Klipper",
      "title": "[adxl345]",
      "url": "https://www.klipper3d.org/G-Codes.html#accelerometer_debug_read"
    }
  ],
  "ACCELEROMETER_DEBUG_WRITE": [
    {
      "brief": "Writes raw \"value\" into a register \"register\". Both \"value\" and \"register\" can be a decimal or a hexadecimal integer. Use with care, and refer to ADXL345 data sheet for the reference.",
      "codes": [
        "ACCELEROMETER_DEBUG_WRITE"
      ],
      "id": "Klipper.ACCELEROMETER_DEBUG_WRITE[0]",
      "parameters": [
        {
          "description": "",
          "label": "[CHIP=<config_name>]",
          "optional": true,
          "tag": "CHIP",
          "values": []
        },
        {
          "description": "",
          "label": "REG=<register>",
          "optional": false,
          "tag": "REG",
          "values": []
        },
        {
          "description": "",
          "label": "VAL=<value>",
          "optional": false,
          "tag": "VAL",
          "values": []
        }
      ],
      "related": [],
      "source": "Klipper",
      "title": "[adxl345]",
      "url": "https://www.klipper3d.org/G-Codes.html#accelerometer_debug_write"
    }
  ],
  "ACCELEROMETER_MEASURE": [
    {
      "brief": "Starts accelerometer measurements at the requested number of samples per second. If CHIP is not specified it defaults to \"adxl345\". The command works in a start-stop mode: when executed for the first time, it starts the measurements, next execution stops them. The results of measurements are written to a file named /tmp/adxl345-<chip>-<name>.csv where <chip> is the name of the accelerometer chip (my_chip_name from [adxl345 my_chip_name]) and <name> is the optional NAME parameter. If NAME is not specified it defaults to the current time in \"YYYYMMDD_HHMMSS\" format. If the accelerometer does not have a name in its config section (simply [adxl345]) then <chip> part of the name is not generated.",
      "codes": [
        "ACCELEROMETER_MEASURE"
      ],
      "id": "Klipper.ACCELEROMETER_MEASURE[0]",
      "parameters": [
        {
          "description": "",
          "label": "[CHIP=<config_name>]",
          "optional": true,
          "tag": "CHIP",
          "values": []
        },
        {
          "description": "",
          "label": "[NAME=<value>]",
          "optional": true,
          "tag": "NAME",
          "values": []
        }
      ],
      "related": [],
      "source": "Klipper",
      "title": "[adxl345]",
      "url": "https://www.klipper3d.org/G-Codes.html#accelerometer_measure"
    }
  ],
  "ACCELEROMETER_QUERY": [
    {
      "brief": "queries accelerometer for the current value. If CHIP is not specified it defaults to \"adxl345\". If RATE is not specified, the default value is used. This command is useful to test the connection to the ADXL345 accelerometer: one of the returned values should be a free-fall acceleration (+/- some noise of the chip).",
      "codes": [
        "ACCELEROMETER_QUERY"
      ],
      "id": "Klipper.ACCELEROMETER_QUERY[0]",
      "parameters": [
        {
          "description": "",
          "label": "[CHIP=<config_name>]",
          "optional": true,
          "tag": "CHIP",
          "values": []
        },
        {
          "description": "",
          "label": "[RATE=<value>]",
          "optional": true,
          "tag": "RATE",
          "values": []
        }
      ],
      "related": [],
      "source": "Klipper",
      "title": "[adxl345]",
      "url": "https://www.klipper3d.org/G-Codes.html#accelerometer_query"
    }
  ],
  "ACTIVATE_EXTRUDER": [
    {
      "brief": "In a printer with multiple extruder config sections, this command changes the active hotend.",
      "codes": [
        "ACTIVATE_EXTRUDER"
      ],
      "id": "Klipper.ACTIVATE_EXTRUDER[0]",
      "parameters": [
        {
          "description": "",
          "label": "EXTRUDER=<config_name>",
          "optional": false,
          "tag": "EXTRUDER",
          "values": []
        }
      ],
      "related": [],
      "source": "Klipper",
      "title": "[extruder]",
      "url": "https://www.klipper3d.org/G-Codes.html#activate_extruder"
    }
  ],
  "ANGLE_CALIBRATE": [
    {
      "brief": "Perform angle calibration on the given sensor (there must be an [angle chip_name] config section that has specified a stepper parameter). IMPORTANT - this tool will command the stepper motor to move without checking the normal kinematic boundary limits. Ideally the motor should be disconnected from any printer carriage before performing calibration. If the stepper can not be disconnected from the printer, make sure the carriage is near the center of its rail before starting calibration. (The stepper motor may move forwards or backwards two full rotations during this test.) After completing this test use the SAVE_CONFIG command to save the calibration data to the config file. In order to use this tool the Python \"numpy\" package must be installed (see the measuring resonance document for more information).",
      "codes": [
        "ANGLE_CALIBRATE"
      ],
      "id": "Klipper.ANGLE_CALIBRATE[0]",
      "parameters": [
        {
          "description": "",
          "label": "CHIP=<chip_name>",
          "optional": false,
          "tag": "CHIP",
          "values": []
        }
      ],
      "related": [],
      "source": "Klipper",
      "title": "[angle]",
      "url": "https://www.klipper3d.org/G-Codes.html#angle_calibrate"
    }
  ],
  "ANGLE_CHIP_CALIBRATE": [
    {
      "brief": "Perform internal sensor calibration, if implemented (MT6826S/MT6835).",
      "codes": [
        "ANGLE_CHIP_CALIBRATE"
      ],
      "id": "Klipper.ANGLE_CHIP_CALIBRATE[0]",
      "parameters": [
        {
          "description": "",
          "label": "CHIP=<chip_name>",
          "optional": false,
          "tag": "CHIP",
          "values": []
        }
      ],
      "related": [],
      "source": "Klipper",
      "title": "[angle]",
      "url": "https://www.klipper3d.org/G-Codes.html#angle_chip_calibrate"
    }
  ],
  "ANGLE_DEBUG_READ": [
    {
      "brief": "Queries sensor register \"register\" (e.g. 44 or 0x2C). Can be useful for debugging purposes. This is only available for tle5012b chips.",
      "codes": [
        "ANGLE_DEBUG_READ"
      ],
      "id": "Klipper.ANGLE_DEBUG_READ[0]",
      "parameters": [
        {
          "description": "",
          "label": "CHIP=<config_name>",
          "optional": false,
          "tag": "CHIP",
          "values": []
        },
        {
          "description": "",
          "label": "REG=<register>",
          "optional": false,
          "tag": "REG",
          "values": []
        }
      ],
      "related": [],
      "source": "Klipper",
      "title": "[angle]",
      "url": "https://www.klipper3d.org/G-Codes.html#angle_debug_read"
    }
  ],
  "ANGLE_DEBUG_WRITE": [
    {
      "brief": "Writes raw \"value\" into register \"register\". Both \"value\" and \"register\" can be a decimal or a hexadecimal integer. Use with care, and refer to sensor data sheet for the reference. This is only available for tle5012b chips.",
      "codes": [
        "ANGLE_DEBUG_WRITE"
      ],
      "id": "Klipper.ANGLE_DEBUG_WRITE[0]",
      "parameters": [
        {
          "description": "",
          "label": "CHIP=<config_name>",
          "optional": false,
          "tag": "CHIP",
          "values": []
        },
        {
          "description": "",
          "label": "REG=<register>",
          "optional": false,
          "tag": "REG",
          "values": []
        },
        {
          "description": "",
          "label": "VAL=<value>",
          "optional": false,
          "tag": "VAL",
          "values": []
        }
      ],
      "related": [],
      "source": "Klipper",
      "title": "[angle]",
      "url": "https://www.klipper3d.org/G-Codes.html#angle_debug_write"
    }
  ],
  "AXIS_TWIST_COMPENSATION_CALIBRATE": [
    {
      "brief": "AXIS_TWIST_COMPENSATION_CALIBRATE [AXIS=<X|Y>] [SAMPLE_COUNT=<value>] [MANUAL_METHOD=manual]",
      "codes": [
        "AXIS_TWIST_COMPENSATION_CALIBRATE"
      ],
      "id": "Klipper.AXIS_TWIST_COMPENSATION_CALIBRATE[0]",
      "parameters": [
        {
          "description": "",
          "label": "[AXIS=<X|Y>]",
          "optional": true,
          "tag": "AXIS",
          "values": []
        },
        {
          "description": "",
          "label": "[SAMPLE_COUNT=<value>]",
          "optional": true,
          "tag": "SAMPLE_COUNT",
          "values": []
        },
        {
          "description": "",
          "label": "[MANUAL_METHOD=manual]",
          "optional": true,
          "tag": "MANUAL_METHOD",
          "values": []
        }
      ],
      "related": [],
      "source": "Klipper",
      "title": "[axis_twist_compensation]",
      "url": "https://www.klipper3d.org/G-Codes.html#axis_twist_compensation_calibrate"
    }
  ],
  "BED_MESH_CALIBRATE": [
    {
      "brief": "This command probes the bed using generated points specified by the parameters in the config. After probing, a mesh is generated and z-movement is adjusted according to the mesh. The mesh is immediately active after successful completion of BED_MESH_CALIBRATE. The mesh will be saved into a profile specified by the PROFILE parameter, or default if unspecified. If ADAPTIVE=1 is specified then the profile name will begin with adaptive- and should not be saved for reuse. See the PROBE command for details on the optional probe parameters. If METHOD=manual is specified then the manual probing tool is activated - see the MANUAL_PROBE command above for details on the additional commands available while this tool is active. The optional HORIZONTAL_MOVE_Z value overrides the horizontal_move_z option specified in the config file. If ADAPTIVE=1 is specified then the objects defined by the Gcode file being printed will be used to define the probed area. The optional ADAPTIVE_MARGIN value overrides the adaptive_margin option specified in the config file.",
      "codes": [
        "BED_MESH_CALIBRATE"
      ],
      "id": "Klipper.BED_MESH_CALIBRATE[0]",
      "parameters": [
        {
          "description": "",
          "label": "[PROFILE=<name>]",
          "optional": true,
          "tag": "PROFILE",
          "values": []
        },
        {
          "description": "",
          "label": "[METHOD=manual]",
          "optional": true,
          "tag": "METHOD",
          "values": []
        },
        {
          "description": "",
          "label": "[HORIZONTAL_MOVE_Z=<value>]",
          "optional": true,
          "tag": "HORIZONTAL_MOVE_Z",
          "values": []
        },
        {
          "description": "",
          "label": "[<probe_parameter>=<value>]",
          "optional": true,
          "tag": "probe_parameter",
          "values": []
        },
        {
          "description": "",
          "label": "[<mesh_parameter>=<value>]",
          "optional": true,
          "tag": "mesh_parameter",
          "values": []
        },
        {
          "description": "",
          "label": "[ADAPTIVE=1]",
          "optional": true,
          "tag": "ADAPTIVE",
          "values": []
        },
        {
          "description": "",
          "label": "[ADAPTIVE_MARGIN=<value>]",
          "optional": true,
          "tag": "ADAPTIVE_MARGIN",
          "values": []
        }
      ],
      "related": [],
      "source": "Klipper",
      "title": "[bed_mesh]",
      "url": "https://www.klipper3d.org/G-Codes.html#bed_mesh_calibrate"
    }
  ],
  "BED_MESH_CLEAR": [
    {
      "brief": "This command clears the mesh and removes all z adjustment. It is recommended to put this in your end-gcode.",
      "codes": [
        "BED_MESH_CLEAR"
      ],
      "id": "Klipper.BED_MESH_CLEAR[0]",
      "parameters": [],
      "related": [],
      "source": "Klipper",
      "title": "[bed_mesh]",
      "url": "https://www.klipper3d.org/G-Codes.html#bed_mesh_clear"
    }
  ],
  "BED_MESH_MAP": [
    {
      "brief": "Like to BED_MESH_OUTPUT, this command prints the current state of the mesh to the terminal. Instead of printing the values in a human readable format, the state is serialized in json format. This allows octoprint plugins to easily capture the data and generate height maps approximating the bed's surface.",
      "codes": [
        "BED_MESH_MAP"
      ],
      "id": "Klipper.BED_MESH_MAP[0]",
      "parameters": [],
      "related": [],
      "source": "Klipper",
      "title": "[bed_mesh]",
      "url": "https://www.klipper3d.org/G-Codes.html#bed_mesh_map"
    }
  ],
  "BED_MESH_OFFSET": [
    {
      "brief": "Applies X, Y, and/or ZFADE offsets to the mesh lookup. This is useful for printers with independent extruders, as an offset is necessary to produce correct Z adjustment after a tool change. Note that a ZFADE offset does not apply additional z-adjustment directly, it is used to correct the fade calculation when a gcode offset has been applied to the Z axis.",
      "codes": [
        "BED_MESH_OFFSET"
      ],
      "id": "Klipper.BED_MESH_OFFSET[0]",
      "parameters": [
        {
          "description": "",
          "label": "[X=<value>]",
          "optional": true,
          "tag": "X",
          "values": []
        },
        {
          "description": "",
          "label": "[Y=<value>]",
          "optional": true,
          "tag": "Y",
          "values": []
        },
        {
          "description": "",
          "label": "[ZFADE=<value]",
          "optional": true,
          "tag": "ZFADE",
          "values": []
        }
      ],
      "related": [],
      "source": "Klipper",
      "title": "[bed_mesh]",
      "url": "https://www.klipper3d.org/G-Codes.html#bed_mesh_offset"
    }
  ],
  "BED_MESH_OUTPUT": [
    {
      "brief": "This command outputs the current probed z values and current mesh values to the terminal. If PGP=1 is specified the X, Y coordinates generated by bed_mesh, along with their associated indices, will be output to the terminal.",
      "codes": [
        "BED_MESH_OUTPUT"
      ],
      "id": "Klipper.BED_MESH_OUTPUT[0]",
      "parameters": [
        {
          "description": "",
          "label": "PGP=[<0:1>]",
          "optional": false,
          "tag": "PGP",
          "values": []
        }
      ],
      "related": [],
      "source": "Klipper",
      "title": "[bed_mesh]",
      "url": "https://www.klipper3d.org/G-Codes.html#bed_mesh_output"
    }
  ],
  "BED_MESH_PROFILE": [
    {
      "brief": "This command provides profile management for mesh state. LOAD will restore the mesh state from the profile matching the supplied name. SAVE will save the current mesh state to a profile matching the supplied name. Remove will delete the profile matching the supplied name from persistent memory. Note that after SAVE or REMOVE operations have been run the SAVE_CONFIG gcode must be run to make the changes to persistent memory permanent.",
      "codes": [
        "BED_MESH_PROFILE"
      ],
      "id": "Klipper.BED_MESH_PROFILE[0]",
      "parameters": [
        {
          "description": "",
          "label": "LOAD=<name>",
          "optional": false,
          "tag": "LOAD",
          "values": []
        },
        {
          "description": "",
          "label": "SAVE=<name>",
          "optional": false,
          "tag": "SAVE",
          "values": []
        },
        {
          "description": "",
          "label": "REMOVE=<name>",
          "optional": false,
          "tag": "REMOVE",
          "values": []
        }
      ],
      "related": [],
      "source": "Klipper",
      "title": "[bed_mesh]",
      "url": "https://www.klipper3d.org/G-Codes.html#bed_mesh_profile"
    }
  ],
  "BED_SCREWS_ADJUST": [
    {
      "brief": "This command will invoke the bed screws adjustment tool. It will command the nozzle to different locations (as defined in the config file) and allow one to make adjustments to the bed screws so that the bed is a constant distance from the nozzle.",
      "codes": [
        "BED_SCREWS_ADJUST"
      ],
      "id": "Klipper.BED_SCREWS_ADJUST[0]",
      "parameters": [],
      "related": [],
      "source": "Klipper",
      "title": "[bed_screws]",
      "url": "https://www.klipper3d.org/G-Codes.html#bed_screws_adjust"
    }
  ],
  "BED_TILT_CALIBRATE": [
    {
      "brief": "This command will probe the points specified in the config and then recommend updated x and y tilt adjustments. See the PROBE command for details on the optional probe parameters. If METHOD=manual is specified then the manual probing tool is activated - see the MANUAL_PROBE command above for details on the additional commands available while this tool is active. The optional HORIZONTAL_MOVE_Z value overrides the horizontal_move_z option specified in the config file.",
      "codes": [
        "BED_TILT_CALIBRATE"
      ],
      "id": "Klipper.BED_TILT_CALIBRATE[0]",
      "parameters": [
        {
          "description": "",
          "label": "[METHOD=manual]",
          "optional": true,
          "tag": "METHOD",
          "values": []
        },
        {
          "description": "",
          "label": "[HORIZONTAL_MOVE_Z=<value>]",
          "optional": true,
          "tag": "HORIZONTAL_MOVE_Z",
          "values": []
        },
        {
          "description": "",
          "label": "[<probe_parameter>=<value>]",
          "optional": true,
          "tag": "probe_parameter",
          "values": []
        }
      ],
      "related": [],
      "source": "Klipper",
      "title": "[bed_tilt]",
      "url": "https://www.klipper3d.org/G-Codes.html#bed_tilt_calibrate"
    }
  ],
  "BLTOUCH_DEBUG": [
    {
      "brief": "This sends a command to the BLTouch. It may be useful for debugging. Available commands are: pin_down, touch_mode, pin_up, self_test, reset. A BL-Touch V3.0 or V3.1 may also support set_5V_output_mode, set_OD_output_mode, output_mode_store commands.",
      "codes": [
        "BLTOUCH_DEBUG"
      ],
      "id": "Klipper.BLTOUCH_DEBUG[0]",
      "parameters": [
        {
          "description": "",
          "label": "COMMAND=<command>",
          "optional": false,
          "tag": "COMMAND",
          "values": []
        }
      ],
      "related": [],
      "source": "Klipper",
      "title": "[bltouch]",
      "url": "https://www.klipper3d.org/G-Codes.html#bltouch_debug"
    }
  ],
  "BLTOUCH_STORE": [
    {
      "brief": "This stores an output mode in the EEPROM of a BLTouch V3.1 Available output_modes are: 5V, OD",
      "codes": [
        "BLTOUCH_STORE"
      ],
      "id": "Klipper.BLTOUCH_STORE[0]",
      "parameters": [
        {
          "description": "",
          "label": "MODE=<output_mode>",
          "optional": false,
          "tag": "MODE",
          "values": []
        }
      ],
      "related": [],
      "source": "Klipper",
      "title": "[bltouch]",
      "url": "https://www.klipper3d.org/G-Codes.html#bltouch_store"
    }
  ],
  "CALC_MEASURED_SKEW": [
    {
      "brief": "Calculates and reports the skew (in radians and degrees) based on a measured print. This can be useful for determining the printer's current skew after correction has been applied. It may also be useful before correction is applied to determine if skew correction is necessary. See Skew Correction for details on skew calibration objects and measurements.",
      "codes": [
        "CALC_MEASURED_SKEW"
      ],
      "id": "Klipper.CALC_MEASURED_SKEW[0]",
      "parameters": [
        {
          "description": "",
          "label": "[AC=<ac_length>]",
          "optional": true,
          "tag": "AC",
          "values": []
        },
        {
          "description": "",
          "label": "[BD=<bd_length>]",
          "optional": true,
          "tag": "BD",
          "values": []
        },
        {
          "description": "",
          "label": "[AD=<ad_length>]",
          "optional": true,
          "tag": "AD",
          "values": []
        }
      ],
      "related": [],
      "source": "Klipper",
      "title": "[skew_correction]",
      "url": "https://www.klipper3d.org/G-Codes.html#calc_measured_skew"
    }
  ],
  "CANCEL_PRINT": [
    {
      "brief": "Cancels the current print.",
      "codes": [
        "CANCEL_PRINT"
      ],
      "id": "Klipper.CANCEL_PRINT[0]",
      "parameters": [],
      "related": [],
      "source": "Klipper",
      "title": "[pause_resume]",
      "url": "https://www.klipper3d.org/G-Codes.html#cancel_print"
    }
  ],
  "CLEAR_PAUSE": [
    {
      "brief": "Clears the current paused state without resuming the print. This is useful if one decides to cancel a print after a PAUSE. It is recommended to add this to your start gcode to make sure the paused state is fresh for each print.",
      "codes": [
        "CLEAR_PAUSE"
      ],
      "id": "Klipper.CLEAR_PAUSE[0]",
      "parameters": [],
      "related": [],
      "source": "Klipper",
      "title": "[pause_resume]",
      "url": "https://www.klipper3d.org/G-Codes.html#clear_pause"
    }
  ],
  "DELTA_ANALYZE": [
    {
      "brief": "This command is used during enhanced delta calibration. See Delta Calibrate for details.",
      "codes": [
        "DELTA_ANALYZE"
      ],
      "id": "Klipper.DELTA_ANALYZE[0]",
      "parameters": [],
      "related": [],
      "source": "Klipper",
      "title": "[delta_calibrate]",
      "url": "https://www.klipper3d.org/G-Codes.html#delta_analyze"
    }
  ],
  "DELTA_CALIBRATE": [
    {
      "brief": "This command will probe seven points on the bed and recommend updated endstop positions, tower angles, and radius. See the PROBE command for details on the optional probe parameters. If METHOD=manual is specified then the manual probing tool is activated - see the MANUAL_PROBE command above for details on the additional commands available while this tool is active. The optional HORIZONTAL_MOVE_Z value overrides the horizontal_move_z option specified in the config file.",
      "codes": [
        "DELTA_CALIBRATE"
      ],
      "id": "Klipper.DELTA_CALIBRATE[0]",
      "parameters": [
        {
          "description": "",
          "label": "[METHOD=manual]",
          "optional": true,
          "tag": "METHOD",
          "values": []
        },
        {
          "description": "",
          "label": "[HORIZONTAL_MOVE_Z=<value>]",
          "optional": true,
          "tag": "HORIZONTAL_MOVE_Z",
          "values": []
        },
        {
          "description": "",
          "label": "[<probe_parameter>=<value>]",
          "optional": true,
          "tag": "probe_parameter",
          "values": []
        }
      ],
      "related": [],
      "source": "Klipper",
      "title": "[delta_calibrate]",
      "url": "https://www.klipper3d.org/G-Codes.html#delta_calibrate_1"
    }
  ],
  "DISABLE_FILAMENT_WIDTH_LOG": [
    {
      "brief": "Turn off diameter logging.",
      "codes": [
        "DISABLE_FILAMENT_WIDTH_LOG"
      ],
      "id": "Klipper.DISABLE_FILAMENT_WIDTH_LOG[0]",
      "parameters": [],
      "related": [],
      "source": "Klipper",
      "title": "[hall_filament_width_sensor]",
      "url": "https://www.klipper3d.org/G-Codes.html#disable_filament_width_log"
    }
  ],
  "DISABLE_FILAMENT_WIDTH_SENSOR": [
    {
      "brief": "Turn off the filament width sensor and stop using it for flow compensation. Resets flow rate to 100%.",
      "codes": [
        "DISABLE_FILAMENT_WIDTH_SENSOR"
      ],
      "id": "Klipper.DISABLE_FILAMENT_WIDTH_SENSOR[0]",
      "parameters": [],
      "related": [],
      "source": "Klipper",
      "title": "[hall_filament_width_sensor]",
      "url": "https://www.klipper3d.org/G-Codes.html#disable_filament_width_sensor"
    }
  ],
  "DUMP_TMC": [
    {
      "brief": "This command will read all TMC driver registers and report their values. If a REGISTER is provided, only the specified register will be dumped.",
      "codes": [
        "DUMP_TMC"
      ],
      "id": "Klipper.DUMP_TMC[0]",
      "parameters": [
        {
          "description": "",
          "label": "STEPPER=<name>",
          "optional": false,
          "tag": "STEPPER",
          "values": []
        },
        {
          "description": "",
          "label": "[REGISTER=<name>]",
          "optional": true,
          "tag": "REGISTER",
          "values": []
        }
      ],
      "related": [],
      "source": "Klipper",
      "title": "[tmcXXXX]",
      "url": "https://www.klipper3d.org/G-Codes.html#dump_tmc"
    }
  ],
  "ENABLE_FILAMENT_WIDTH_LOG": [
    {
      "brief": "Turn on diameter logging.",
      "codes": [
        "ENABLE_FILAMENT_WIDTH_LOG"
      ],
      "id": "Klipper.ENABLE_FILAMENT_WIDTH_LOG[0]",
      "parameters": [],
      "related": [],
      "source": "Klipper",
      "title": "[hall_filament_width_sensor]",
      "url": "https://www.klipper3d.org/G-Codes.html#enable_filament_width_log"
    }
  ],
  "ENABLE_FILAMENT_WIDTH_SENSOR": [
    {
      "brief": "Turn on the filament width sensor and enable or disable flow compensation. If FLOW_COMPENSATION is not specified, the current flow compensation state is preserved.",
      "codes": [
        "ENABLE_FILAMENT_WIDTH_SENSOR"
      ],
      "id": "Klipper.ENABLE_FILAMENT_WIDTH_SENSOR[0]",
      "parameters": [
        {
          "description": "",
          "label": "[FLOW_COMPENSATION=[0|1]",
          "optional": true,
          "tag": "FLOW_COMPENSATION",
          "values": []
        }
      ],
      "related": [],
      "source": "Klipper",
      "title": "[hall_filament_width_sensor]",
      "url": "https://www.klipper3d.org/G-Codes.html#enable_filament_width_sensor"
    }
  ],
  "ENDSTOP_PHASE_CALIBRATE": [
    {
      "brief": "If no STEPPER parameter is provided then this command will reports statistics on endstop stepper phases during past homing operations. When a STEPPER parameter is provided it arranges for the given endstop phase setting to be written to the config file (in conjunction with the SAVE_CONFIG command).",
      "codes": [
        "ENDSTOP_PHASE_CALIBRATE"
      ],
      "id": "Klipper.ENDSTOP_PHASE_CALIBRATE[0]",
      "parameters": [
        {
          "description": "",
          "label": "[STEPPER=<config_name>]",
          "optional": true,
          "tag": "STEPPER",
          "values": []
        }
      ],
      "related": [],
      "source": "Klipper",
      "title": "[endstop_phase]",
      "url": "https://www.klipper3d.org/G-Codes.html#endstop_phase_calibrate"
    }
  ],
  "EXCLUDE_OBJECT": [
    {
      "brief": "With no parameters, this will return a list of all currently excluded objects.",
      "codes": [
        "EXCLUDE_OBJECT"
      ],
      "id": "Klipper.EXCLUDE_OBJECT[0]",
      "parameters": [
        {
          "description": "",
          "label": "[NAME=object_name]",
          "optional": true,
          "tag": "NAME",
          "values": []
        },
        {
          "description": "",
          "label": "[CURRENT=1]",
          "optional": true,
          "tag": "CURRENT",
          "values": []
        },
        {
          "description": "",
          "label": "[RESET=1]",
          "optional": true,
          "tag": "RESET",
          "values": []
        }
      ],
      "related": [],
      "source": "Klipper",
      "title": "[exclude_object]",
      "url": "https://www.klipper3d.org/G-Codes.html#exclude_object_1"
    }
  ],
  "EXCLUDE_OBJECT_DEFINE": [
    {
      "brief": "Provides a summary of an object in the file.",
      "codes": [
        "EXCLUDE_OBJECT_DEFINE"
      ],
      "id": "Klipper.EXCLUDE_OBJECT_DEFINE[0]",
      "parameters": [
        {
          "description": "",
          "label": "[NAME=object_name",
          "optional": true,
          "tag": "NAME",
          "values": []
        },
        {
          "description": "",
          "label": "[CENTER=X,Y]",
          "optional": true,
          "tag": "CENTER",
          "values": []
        },
        {
          "description": "",
          "label": "[POLYGON=[[x,y],...]]",
          "optional": true,
          "tag": "POLYGON",
          "values": []
        },
        {
          "description": "",
          "label": "[RESET=1]",
          "optional": true,
          "tag": "RESET",
          "values": []
        },
        {
          "description": "",
          "label": "[JSON=1]",
          "optional": true,
          "tag": "JSON",
          "values": []
        }
      ],
      "related": [],
      "source": "Klipper",
      "title": "[exclude_object]",
      "url": "https://www.klipper3d.org/G-Codes.html#exclude_object_define"
    }
  ],
  "EXCLUDE_OBJECT_END": [
    {
      "brief": "Denotes the end of the object's gcode for the layer. It is paired with EXCLUDE_OBJECT_START. A NAME parameter is optional, and will only warn when the provided name does not match the current object.",
      "codes": [
        "EXCLUDE_OBJECT_END"
      ],
      "id": "Klipper.EXCLUDE_OBJECT_END[0]",
      "parameters": [
        {
          "description": "",
          "label": "[NAME=object_name]",
          "optional": true,
          "tag": "NAME",
          "values": []
        }
      ],
      "related": [],
      "source": "Klipper",
      "title": "[exclude_object]",
      "url": "https://www.klipper3d.org/G-Codes.html#exclude_object_end"
    }
  ],
  "EXCLUDE_OBJECT_START": [
    {
      "brief": "This command takes a NAME parameter and denotes the start of the gcode for an object on the current layer.",
      "codes": [
        "EXCLUDE_OBJECT_START"
      ],
      "id": "Klipper.EXCLUDE_OBJECT_START[0]",
      "parameters": [
        {
          "description": "",
          "label": "NAME=object_name",
          "optional": false,
          "tag": "NAME",
          "values": []
        }
      ],
      "related": [],
      "source": "Klipper",
      "title": "[exclude_object]",
      "url": "https://www.klipper3d.org/G-Codes.html#exclude_object_start"
    }
  ],
  "FIRMWARE_RESTART": [
    {
      "brief": "This is similar to a RESTART command, but it also clears any error state from the micro-controller.",
      "codes": [
        "FIRMWARE_RESTART"
      ],
      "id": "Klipper.FIRMWARE_RESTART[0]",
      "parameters": [],
      "related": [],
      "source": "Klipper",
      "title": "[gcode]",
      "url": "https://www.klipper3d.org/G-Codes.html#firmware_restart"
    }
  ],
  "FORCE_MOVE": [
    {
      "brief": "This command will forcibly move the given stepper the given distance (in mm) at the given constant velocity (in mm/s). If ACCEL is specified and is greater than zero, then the given acceleration (in mm/s^2) will be used; otherwise no acceleration is performed. No boundary checks are performed; no kinematic updates are made; other parallel steppers on an axis will not be moved. Use caution as an incorrect command could cause damage! Using this command will almost certainly place the low-level kinematics in an incorrect state; issue a G28 afterwards to reset the kinematics. This command is intended for low-level diagnostics and debugging.",
      "codes": [
        "FORCE_MOVE"
      ],
      "id": "Klipper.FORCE_MOVE[0]",
      "parameters": [
        {
          "description": "",
          "label": "STEPPER=<config_name>",
          "optional": false,
          "tag": "STEPPER",
          "values": []
        },
        {
          "description": "",
          "label": "DISTANCE=<value>",
          "optional": false,
          "tag": "DISTANCE",
          "values": []
        },
        {
          "description": "",
          "label": "VELOCITY=<value>",
          "optional": false,
          "tag": "VELOCITY",
          "values": []
        },
        {
          "description": "",
          "label": "[ACCEL=<value>]",
          "optional": true,
          "tag": "ACCEL",
          "values": []
        }
      ],
      "related": [],
      "source": "Klipper",
      "title": "[force_move]",
      "url": "https://www.klipper3d.org/G-Codes.html#force_move_1"
    }
  ],
  "G0": [
    {
      "brief": "* G0 : Rapid Move\n* G1 : Linear Move",
      "codes": [
        "G0",
        "G1"
      ],
      "id": "RepRap.G0[0]",
      "parameters": [
        {
          "description": " The position to move to on the X axis",
          "label": "Xnnn",
          "optional": true,
          "tag": "X",
          "values": []
        },
        {
          "description": " The position to move to on the Y axis",
          "label": "Ynnn",
          "optional": true,
          "tag": "Y",
          "values": []
        },
        {
          "description": " The position to move to on the Z axis",
          "label": "Znnn",
          "optional": true,
          "tag": "Z",
          "values": []
        },
        {
          "description": " The amount to extrude between the starting point and ending point",
          "label": "Ennn",
          "optional": true,
          "tag": "E",
          "values": []
        },
        {
          "description": " The feedrate per minute of the move between the starting point and ending point (if supplied)",
          "label": "Fnnn",
          "optional": true,
          "tag": "F",
          "values": []
        },
        {
          "description": " (RepRapFirmware) Flag to check if an endstop was hit (H1 to check, H0 to ignore, other  see note, default is H0)",
          "label": "Hnnn",
          "optional": true,
          "tag": "H",
          "values": []
        },
        {
          "description": " (RepRapFirmware) Restore point number ",
          "label": "Rnnn",
          "optional": true,
          "tag": "R",
          "values": []
        },
        {
          "description": " Laser cutter/engraver power. In RepRapFirmware, when not in laser mode S in interpreted the same as H.",
          "label": "Snnn",
          "optional": true,
          "tag": "S",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "G0 & G1: Move",
      "url": "https://reprap.org/wiki/G-code#G0_.26_G1:_Move"
    }
  ],
  "G1": [
    {
      "brief": "",
      "codes": [
        "G1"
      ],
      "id": "Klipper.G1[0]",
      "parameters": [
        {
          "description": "",
          "label": "[X<pos>]",
          "optional": true,
          "tag": "X",
          "values": []
        },
        {
          "description": "",
          "label": "[Y<pos>]",
          "optional": true,
          "tag": "Y",
          "values": []
        },
        {
          "description": "",
          "label": "[Z<pos>]",
          "optional": true,
          "tag": "Z",
          "values": []
        },
        {
          "description": "",
          "label": "[E<pos>]",
          "optional": true,
          "tag": "E",
          "values": []
        },
        {
          "description": "",
          "label": "[F<speed>]",
          "optional": true,
          "tag": "F",
          "values": []
        }
      ],
      "related": [],
      "source": "Klipper",
      "title": "Move (G0 or G1)",
      "url": "https://www.klipper3d.org/G-Codes.html#g-code-commands"
    },
    {
      "brief": "* G0 : Rapid Move\n* G1 : Linear Move",
      "codes": [
        "G0",
        "G1"
      ],
      "id": "RepRap.G1[0]",
      "parameters": [
        {
          "description": " The position to move to on the X axis",
          "label": "Xnnn",
          "optional": true,
          "tag": "X",
          "values": []
        },
        {
          "description": " The position to move to on the Y axis",
          "label": "Ynnn",
          "optional": true,
          "tag": "Y",
          "values": []
        },
        {
          "description": " The position to move to on the Z axis",
          "label": "Znnn",
          "optional": true,
          "tag": "Z",
          "values": []
        },
        {
          "description": " The amount to extrude between the starting point and ending point",
          "label": "Ennn",
          "optional": true,
          "tag": "E",
          "values": []
        },
        {
          "description": " The feedrate per minute of the move between the starting point and ending point (if supplied)",
          "label": "Fnnn",
          "optional": true,
          "tag": "F",
          "values": []
        },
        {
          "description": " (RepRapFirmware) Flag to check if an endstop was hit (H1 to check, H0 to ignore, other  see note, default is H0)",
          "label": "Hnnn",
          "optional": true,
          "tag": "H",
          "values": []
        },
        {
          "description": " (RepRapFirmware) Restore point number ",
          "label": "Rnnn",
          "optional": true,
          "tag": "R",
          "values": []
        },
        {
          "description": " Laser cutter/engraver power. In RepRapFirmware, when not in laser mode S in interpreted the same as H.",
          "label": "Snnn",
          "optional": true,
          "tag": "S",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "G0 & G1: Move",
      "url": "https://reprap.org/wiki/G-code#G0_.26_G1:_Move"
    }
  ],
  "G10": [
    {
      "brief": "Retracts the extruder using the currently configured parameters.",
      "codes": [
        "G10"
      ],
      "id": "Klipper.G10[0]",
      "parameters": [],
      "related": [],
      "source": "Klipper",
      "title": "",
      "url": "https://www.klipper3d.org/G-Codes.html#firmware_retraction"
    },
    {
      "brief": "",
      "codes": [
        "G10"
      ],
      "id": "RepRap.G10[0]",
      "parameters": [
        {
          "description": " Tool number",
          "label": "Pnnn",
          "optional": true,
          "tag": "P",
          "values": []
        },
        {
          "description": " Offset mode ",
          "label": "Lnnn",
          "optional": true,
          "tag": "L",
          "values": []
        },
        {
          "description": " X offset",
          "label": "Xnnn",
          "optional": true,
          "tag": "X",
          "values": []
        },
        {
          "description": " Y offset",
          "label": "Ynnn",
          "optional": true,
          "tag": "Y",
          "values": []
        },
        {
          "description": " Z offset",
          "label": "Znnn",
          "optional": true,
          "tag": "Z",
          "values": []
        },
        {
          "description": " other axis offsets",
          "label": "U,V,W,A,B,Cnnn",
          "optional": true,
          "tag": "U",
          "values": []
        },
        {
          "description": " Standby temperature(s) (RepRapFirmware)",
          "label": "Rnnn",
          "optional": true,
          "tag": "R",
          "values": []
        },
        {
          "description": " Active temperature(s) (RepRapFirmware)",
          "label": "Snnn",
          "optional": true,
          "tag": "S",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "G10: Set tool Offset and/or workplace coordinates and/or tool temperatures",
      "url": "https://reprap.org/wiki/G-code#G10:_Set_tool_Offset_and.2For_workplace_coordinates_and.2For_tool_temperatures"
    },
    {
      "brief": "",
      "codes": [
        "G10"
      ],
      "id": "RepRap.G10[1]",
      "parameters": [
        {
          "description": " retract length (S1 = long retract, S0 = short retract = default) (Repetier only)",
          "label": "Snnn",
          "optional": true,
          "tag": "S",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "G10: Retract",
      "url": "https://reprap.org/wiki/G-code#G10:_Retract"
    }
  ],
  "G100": [
    {
      "brief": "",
      "codes": [
        "G100"
      ],
      "id": "RepRap.G100[0]",
      "parameters": [
        {
          "description": " Flag to set floor for X axis",
          "label": "X",
          "optional": true,
          "tag": "X",
          "values": []
        },
        {
          "description": " Flag to set floor for Y axis",
          "label": "Y",
          "optional": true,
          "tag": "Y",
          "values": []
        },
        {
          "description": " Flag to set floor for Z axis",
          "label": "Z",
          "optional": true,
          "tag": "Z",
          "values": []
        },
        {
          "description": " Radius to add",
          "label": "Rnnn",
          "optional": true,
          "tag": "R",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "G100: Calibrate floor or rod radius",
      "url": "https://reprap.org/wiki/G-code#G100:_Calibrate_floor_or_rod_radius"
    }
  ],
  "G11": [
    {
      "brief": "Unretracts the extruder using the currently configured parameters.",
      "codes": [
        "G11"
      ],
      "id": "Klipper.G11[0]",
      "parameters": [],
      "related": [],
      "source": "Klipper",
      "title": "",
      "url": "https://www.klipper3d.org/G-Codes.html#firmware_retraction"
    },
    {
      "brief": "",
      "codes": [
        "G11"
      ],
      "id": "RepRap.G11[0]",
      "parameters": [
        {
          "description": " retract length (S1 = long retract, S0 = short retract = default) (Repetier only)",
          "label": "Snnn",
          "optional": true,
          "tag": "S",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "G11: Unretract",
      "url": "https://reprap.org/wiki/G-code#G11:_Unretract"
    }
  ],
  "G12": [
    {
      "brief": "",
      "codes": [
        "G12"
      ],
      "id": "RepRap.G12[0]",
      "parameters": [
        {
          "description": " Pattern style selection",
          "label": "Pnnn",
          "optional": true,
          "tag": "P",
          "values": []
        },
        {
          "description": " Number of strokes (i.e. back-and-forth movements)",
          "label": "Snnn",
          "optional": true,
          "tag": "S",
          "values": []
        },
        {
          "description": " Number of repetitions",
          "label": "Tnnn",
          "optional": true,
          "tag": "T",
          "values": []
        },
        {
          "description": " 0=Never 1=Always apply software endstops (Marlin 2.0.6+)",
          "label": "Ennn",
          "optional": true,
          "tag": "E",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "G12: Clean Tool",
      "url": "https://reprap.org/wiki/G-code#G12:_Clean_Tool"
    }
  ],
  "G130": [
    {
      "brief": "",
      "codes": [
        "G130"
      ],
      "id": "RepRap.G130[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "G130: Set digital potentiometer value",
      "url": "https://reprap.org/wiki/G-code#G130:_Set_digital_potentiometer_value"
    }
  ],
  "G131": [
    {
      "brief": "",
      "codes": [
        "G131"
      ],
      "id": "RepRap.G131[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "G131: Remove offset",
      "url": "https://reprap.org/wiki/G-code#G131:_Remove_offset"
    }
  ],
  "G132": [
    {
      "brief": "",
      "codes": [
        "G132"
      ],
      "id": "RepRap.G132[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "G132: Calibrate endstop offsets",
      "url": "https://reprap.org/wiki/G-code#G132:_Calibrate_endstop_offsets"
    }
  ],
  "G133": [
    {
      "brief": "",
      "codes": [
        "G133"
      ],
      "id": "RepRap.G133[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "G133: Measure steps to top",
      "url": "https://reprap.org/wiki/G-code#G133:_Measure_steps_to_top"
    }
  ],
  "G161": [
    {
      "brief": "",
      "codes": [
        "G161"
      ],
      "id": "RepRap.G161[0]",
      "parameters": [
        {
          "description": " Flag to home the X axis to its minimum position",
          "label": "X",
          "optional": true,
          "tag": "X",
          "values": []
        },
        {
          "description": " Flag to home the Y axis to its minimum position",
          "label": "Y",
          "optional": true,
          "tag": "Y",
          "values": []
        },
        {
          "description": " Flag to home the Z axis to its minimum position",
          "label": "Z",
          "optional": true,
          "tag": "Z",
          "values": []
        },
        {
          "description": " Desired feedrate for this command",
          "label": "Fnnn",
          "optional": true,
          "tag": "F",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "G161: Home axes to minimum",
      "url": "https://reprap.org/wiki/G-code#G161:_Home_axes_to_minimum"
    }
  ],
  "G162": [
    {
      "brief": "",
      "codes": [
        "G162"
      ],
      "id": "RepRap.G162[0]",
      "parameters": [
        {
          "description": " Flag to home the X axis to its maximum position",
          "label": "X",
          "optional": true,
          "tag": "X",
          "values": []
        },
        {
          "description": " Flag to home the Y axis to its maximum position",
          "label": "Y",
          "optional": true,
          "tag": "Y",
          "values": []
        },
        {
          "description": " Flag to home the Z axis to its maximum position",
          "label": "Z",
          "optional": true,
          "tag": "Z",
          "values": []
        },
        {
          "description": " Desired feedrate for this command",
          "label": "Fnnn",
          "optional": true,
          "tag": "F",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "G162: Home axes to maximum",
      "url": "https://reprap.org/wiki/G-code#G162:_Home_axes_to_maximum"
    }
  ],
  "G17": [
    {
      "brief": "These codes set the current plane as follows:\n* G17 : XY (default)\n* G18 : ZX\n* G19 : YZ\nThis mode applies to G2/G3 arc moves. Normal arc moves are in the XY plane, and for most applications that's all you need. For CNC routing it can be useful to do small \"digging\" moves while making cuts, so to keep the G-code compact it uses G2/G3 arcs involving the Z plane.\nThese commands are supported in Marlin 1.1.4 and later with ARC_SUPPORT and CNC_WORKSPACE_PLANES enabled.",
      "codes": [
        "G17",
        "G18",
        "G19"
      ],
      "id": "RepRap.G17[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "G17..19: Plane Selection (CNC specific)",
      "url": "https://reprap.org/wiki/G-code#G17..19:_Plane_Selection_.28CNC_specific.29"
    }
  ],
  "G18": [
    {
      "brief": "These codes set the current plane as follows:\n* G17 : XY (default)\n* G18 : ZX\n* G19 : YZ\nThis mode applies to G2/G3 arc moves. Normal arc moves are in the XY plane, and for most applications that's all you need. For CNC routing it can be useful to do small \"digging\" moves while making cuts, so to keep the G-code compact it uses G2/G3 arcs involving the Z plane.\nThese commands are supported in Marlin 1.1.4 and later with ARC_SUPPORT and CNC_WORKSPACE_PLANES enabled.",
      "codes": [
        "G17",
        "G18",
        "G19"
      ],
      "id": "RepRap.G18[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "G17..19: Plane Selection (CNC specific)",
      "url": "https://reprap.org/wiki/G-code#G17..19:_Plane_Selection_.28CNC_specific.29"
    }
  ],
  "G19": [
    {
      "brief": "These codes set the current plane as follows:\n* G17 : XY (default)\n* G18 : ZX\n* G19 : YZ\nThis mode applies to G2/G3 arc moves. Normal arc moves are in the XY plane, and for most applications that's all you need. For CNC routing it can be useful to do small \"digging\" moves while making cuts, so to keep the G-code compact it uses G2/G3 arcs involving the Z plane.\nThese commands are supported in Marlin 1.1.4 and later with ARC_SUPPORT and CNC_WORKSPACE_PLANES enabled.",
      "codes": [
        "G17",
        "G18",
        "G19"
      ],
      "id": "RepRap.G19[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "G17..19: Plane Selection (CNC specific)",
      "url": "https://reprap.org/wiki/G-code#G17..19:_Plane_Selection_.28CNC_specific.29"
    }
  ],
  "G2": [
    {
      "brief": "",
      "codes": [
        "G2",
        "G3"
      ],
      "id": "RepRap.G2[0]",
      "parameters": [
        {
          "description": " The position to move to on the X axis",
          "label": "Xnnn",
          "optional": true,
          "tag": "X",
          "values": []
        },
        {
          "description": " The position to move to on the Y axis",
          "label": "Ynnn",
          "optional": true,
          "tag": "Y",
          "values": []
        },
        {
          "description": " The position to move to on the Z axis (optional, may not be supported in some firmwares)",
          "label": "Znnn",
          "optional": true,
          "tag": "Z",
          "values": []
        },
        {
          "description": " The point in X space from the current X position to maintain a constant distance from",
          "label": "Innn",
          "optional": true,
          "tag": "I",
          "values": []
        },
        {
          "description": " The point in Y space from the current Y position to maintain a constant distance from",
          "label": "Jnnn",
          "optional": true,
          "tag": "J",
          "values": []
        },
        {
          "description": " The amount to extrude between the starting point and ending point",
          "label": "Ennn",
          "optional": true,
          "tag": "E",
          "values": []
        },
        {
          "description": " The feedrate per minute of the move between the starting point and ending point (if supplied)",
          "label": "Fnnn",
          "optional": true,
          "tag": "F",
          "values": []
        },
        {
          "description": " The point in Z space from the current Z position to maintain a constant distance from (used only when the current plane is YZ or ZX - see G18 and G19)",
          "label": "Knnn",
          "optional": true,
          "tag": "K",
          "values": []
        },
        {
          "description": " The radius of the arc (can be used in place of I and J, may not be supported in some firmwares)",
          "label": "Rnnn",
          "optional": true,
          "tag": "R",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "G2 & G3: Controlled Arc Move",
      "url": "https://reprap.org/wiki/G-code#G2_.26_G3:_Controlled_Arc_Move"
    }
  ],
  "G20": [
    {
      "brief": "",
      "codes": [
        "G20"
      ],
      "id": "RepRap.G20[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "G20: Set Units to Inches",
      "url": "https://reprap.org/wiki/G-code#G20:_Set_Units_to_Inches"
    }
  ],
  "G21": [
    {
      "brief": "",
      "codes": [
        "G21"
      ],
      "id": "RepRap.G21[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "G21: Set Units to Millimeters",
      "url": "https://reprap.org/wiki/G-code#G21:_Set_Units_to_Millimeters"
    }
  ],
  "G22": [
    {
      "brief": "",
      "codes": [
        "G22"
      ],
      "id": "RepRap.G22[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "G22: Firmware Retract",
      "url": "https://reprap.org/wiki/G-code#G22:_Firmware_Retract"
    }
  ],
  "G23": [
    {
      "brief": "",
      "codes": [
        "G23"
      ],
      "id": "RepRap.G23[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "G23: Firmware Recover",
      "url": "https://reprap.org/wiki/G-code#G23:_Firmware_Recover"
    }
  ],
  "G26": [
    {
      "brief": "",
      "codes": [
        "G26"
      ],
      "id": "RepRap.G26[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "G26: Mesh Validation Pattern",
      "url": "https://reprap.org/wiki/G-code#G26:_Mesh_Validation_Pattern"
    }
  ],
  "G27": [
    {
      "brief": "Park the toolhead (i.e., nozzle) at a predefined XY position, with a Z raise value that applies over 0 or over the current position depending on the P parameter.\nIn Marlin this G-code is enabled by NOZZLE_PARK_FEATURE and the park position is defined by NOZZLE_PARK_POINT. See G27 Park Toolhead for details.",
      "codes": [
        "G27"
      ],
      "id": "RepRap.G27[0]",
      "parameters": [
        {
          "description": " X park position ",
          "label": "Xnnn",
          "optional": true,
          "tag": "X",
          "values": []
        },
        {
          "description": " Y park position ",
          "label": "Ynnn",
          "optional": true,
          "tag": "Y",
          "values": []
        },
        {
          "description": " Z park position ",
          "label": "Znnn",
          "optional": true,
          "tag": "Z",
          "values": []
        },
        {
          "description": " [value] Z action",
          "label": "Pn",
          "optional": true,
          "tag": "P",
          "values": []
        },
        {
          "description": ":   (Default) Relative raise by NOZZLE_PARK_Z_RAISE_MIN before XY parking",
          "label": "0",
          "optional": true,
          "tag": "0",
          "values": []
        },
        {
          "description": ":   (Default) Absolute move to NOZZLE_PARK_POINT.z before XY parking. This may move the nozzle down, so use with caution!",
          "label": "1",
          "optional": true,
          "tag": "1",
          "values": []
        },
        {
          "description": ":   Relative raise by NOZZLE_PARK_POINT.z before XY parking.",
          "label": "2",
          "optional": true,
          "tag": "2",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "G27: Park toolhead",
      "url": "https://reprap.org/wiki/G-code#G27:_Park_toolhead"
    }
  ],
  "G28": [
    {
      "brief": "",
      "codes": [
        "G28"
      ],
      "id": "Klipper.G28[0]",
      "parameters": [
        {
          "description": "",
          "label": "[X]",
          "optional": true,
          "tag": "X",
          "values": []
        },
        {
          "description": "",
          "label": "[Y]",
          "optional": true,
          "tag": "Y",
          "values": []
        },
        {
          "description": "",
          "label": "[Z]",
          "optional": true,
          "tag": "Z",
          "values": []
        }
      ],
      "related": [],
      "source": "Klipper",
      "title": "Move to origin",
      "url": "https://www.klipper3d.org/G-Codes.html#g-code-commands"
    },
    {
      "brief": "",
      "codes": [
        "G28"
      ],
      "id": "RepRap.G28[0]",
      "parameters": [
        {
          "description": " Flag to go back to the X axis origin",
          "label": "X",
          "optional": true,
          "tag": "X",
          "values": []
        },
        {
          "description": " Flag to go back to the Y axis origin",
          "label": "Y",
          "optional": true,
          "tag": "Y",
          "values": []
        },
        {
          "description": " Flag to go back to the Z axis origin",
          "label": "Z",
          "optional": true,
          "tag": "Z",
          "values": []
        },
        {
          "description": " imprecise: do not perform precise refinement ",
          "label": "I",
          "optional": true,
          "tag": "I",
          "values": []
        },
        {
          "description": " Force leveling state ON (if possible) or OFF after homing (Requires RESTORE_LEVELING_AFTER_G28 or ENABLE_LEVELING_AFTER_G28) ",
          "label": "L",
          "optional": true,
          "tag": "L",
          "values": []
        },
        {
          "description": " No-change mode (do not change any motion setting such as feedrate) ",
          "label": "N",
          "optional": true,
          "tag": "N",
          "values": []
        },
        {
          "description": " Home only if the position is not known and trusted ",
          "label": "O",
          "optional": true,
          "tag": "O",
          "values": []
        },
        {
          "description": " Do not check print sheet presence ",
          "label": "P",
          "optional": true,
          "tag": "P",
          "values": []
        },
        {
          "description": " <linear> Raise by n mm/inches before homing ",
          "label": "R",
          "optional": true,
          "tag": "R",
          "values": []
        },
        {
          "description": " Simulated homing only in MARLIN_DEV_MODE ",
          "label": "S",
          "optional": true,
          "tag": "S",
          "values": []
        },
        {
          "description": " Suppress mesh bed leveling if `X`, `Y` or `Z` are not provided ",
          "label": "W",
          "optional": true,
          "tag": "W",
          "values": []
        },
        {
          "description": " Calibrate X and Y origin (home) - Only on MK3/s ",
          "label": "C",
          "optional": true,
          "tag": "C",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "G28: Move to Origin (Home)",
      "url": "https://reprap.org/wiki/G-code#G28:_Move_to_Origin_.28Home.29"
    }
  ],
  "G29": [
    {
      "brief": "This command uses a probe to measure the bed height at 3 or more points to determine its tilt and overall flatness. It then enables compensation so that the nozzle will remain parallel to the bed. The printer must be homed with G28 before using this command.\nEach firmware behaves differently and depends on the type of bed leveling that's been configured. For example, Marlin 1.0.2 provides 3 different types of automatic bed leveling (probe required) and a manual bed leveling option. See your firmware's documentation for the specific options available.",
      "codes": [
        "G29"
      ],
      "id": "RepRap.G29[0]",
      "parameters": [
        {
          "description": " Firmware-dependent behavior",
          "label": "Snnn",
          "optional": true,
          "tag": "S",
          "values": []
        },
        {
          "description": " Optional file name for bed height map file (RepRapFirmware only)",
          "label": "Pfile.csv",
          "optional": true,
          "tag": "P",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "G29: Detailed Z-Probe",
      "url": "https://reprap.org/wiki/G-code#G29:_Detailed_Z-Probe"
    },
    {
      "brief": "Marlin 1.0.2 and earlier provides three options for automatic bed leveling:\n* The 3-point method probes the bed at three points to produce a matrix, adjusting for a flat but tilted bed.\n* The planar grid method (non-Delta) probes a grid pattern to produce a matrix by the \"least-squares\" method, adjusting for a flat but tilted bed.\n* The bilinear grid method (Delta only) probes a grid pattern to produce a mesh, using bilinear interpolation to adjust for an uneven bed.\nMarlin 1.1.0 and later allows the bilinear grid (i.e., \"mesh\") method to be used on all types of machines, not just deltas. This is the recommended leveling method going forward.\nAlso in Marlin 1.1.0 and later, the PROBE_MANUALLY option allows all forms of Auto Bed Leveling to be used without a probe. The procedure is similar to that of MESH_BED_LEVELING (see below). Begin the process with G29 to move the nozzle to the first point. Adjust the Z axis using G1 or your host software. Send G29 again to move to the next point and repeat until all points have been sampled.",
      "codes": [
        "G29"
      ],
      "id": "RepRap.G29[1]",
      "parameters": [
        {
          "description": " Set the size of the grid that will be probed (P x P points). Not supported by non-linear delta printer bed leveling. Example: G29 P4",
          "label": "P",
          "optional": true,
          "tag": "P",
          "values": []
        },
        {
          "description": " Set the XY travel speed between probe points (in units/min)",
          "label": "S",
          "optional": true,
          "tag": "S",
          "values": []
        },
        {
          "description": " Dry-Run mode. Just evaluate the bed Topology - Don't apply or clean the rotation Matrix. Useful to check the topology after a first run of G29.",
          "label": "D",
          "optional": true,
          "tag": "D",
          "values": []
        },
        {
          "description": " Set the verbose level (0-4). Example: G29 V3",
          "label": "V",
          "optional": true,
          "tag": "V",
          "values": []
        },
        {
          "description": " Generate a Bed Topology Report. Example: G29 P5 T for a detailed report. This is useful for manual bed leveling and finding flaws in the bed (to assist with part placement). Not supported by non-linear delta printer bed leveling.",
          "label": "T",
          "optional": true,
          "tag": "T",
          "values": []
        },
        {
          "description": " Set the Front limit of the probing grid",
          "label": "F",
          "optional": true,
          "tag": "F",
          "values": []
        },
        {
          "description": " Set the Back limit of the probing grid",
          "label": "B",
          "optional": true,
          "tag": "B",
          "values": []
        },
        {
          "description": " Set the Left limit of the probing grid",
          "label": "L",
          "optional": true,
          "tag": "L",
          "values": []
        },
        {
          "description": " Set the Right limit of the probing grid",
          "label": "R",
          "optional": true,
          "tag": "R",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "G29 Auto Bed Leveling (Marlin - MK4duo)",
      "url": "https://reprap.org/wiki/G-code#G29_Auto_Bed_Leveling_.28Marlin_-_MK4duo.29"
    },
    {
      "brief": "Marlin firmware (version 1.1.0 and later) includes the AUTO_BED_LEVELING_UBL option for Unified Bed Leveling. UBL combines mesh leveling, tilted plane adjustment, 3-point leveling, and manual editing tools all together in a single package. To accomplish so much, UBL overloads `G29` with several new parameters and provides an additional G26 Mesh Tuning feature.\nSee the MarlinFW website for a dedicated Unified Bed Leveling page and complete documentation on `G29` for UBL and `G26` Mesh Validation.",
      "codes": [
        "G29"
      ],
      "id": "RepRap.G29[2]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "G29 Unified Bed Leveling (Marlin - MK4duo)",
      "url": "https://reprap.org/wiki/G-code#G29_Unified_Bed_Leveling_.28Marlin_-_MK4duo.29"
    },
    {
      "brief": "Marlin firmware (version 1.0.2 and later) also provides a MESH_BED_LEVELING feature that can be used to perform bed leveling on machines lacking a probe. This form of bed leveling compensates for uneven Z height across the surface of the bed using a mesh and bilinear interpolation.",
      "codes": [
        "G29"
      ],
      "id": "RepRap.G29[3]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "G29 Manual Bed Leveling (Marlin - MK4duo)",
      "url": "https://reprap.org/wiki/G-code#G29_Manual_Bed_Leveling_.28Marlin_-_MK4duo.29"
    },
    {
      "brief": "Repetier firmware since v0.91 supports G29 with the optional Snnn parameter as described below. Useful to simply detect the Z bed angle so you can manually readjust your bed and get it as close to in plane as possible. If you wish to apply automatic software Z plane compensation on Repetier, use G32 instead with firmware 0.92.8 and above.\n:S0 Default value. Z bed heights are calculated at the measured points, relative to current Z position before issuing G29.\n:S1 Same as S0, except printer immediately moves to Z maximum position (Z max endstop required!), and calculates new Z maximum height. You must first issue G28 Z to home to Z maximum position before issuing G29 Snnn for this to work correctly, or the printer height will be invalid.\n:S2 Same as S1, except new calculated Z height is also stored to EEPROM.",
      "codes": [
        "G29"
      ],
      "id": "RepRap.G29[4]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "G29 Auto Bed Leveling (Repetier-Firmware)",
      "url": "https://reprap.org/wiki/G-code#G29_Auto_Bed_Leveling_.28Repetier-Firmware.29"
    },
    {
      "brief": "RepRapFirmware:\n:S0 (default if no S parameter) Probe the bed, save the height map in a file on the SD card, and activate the height map. The default folder for the height map file is /sys and the default file name is heightmap.csv.\n:S1 Load the height map from file and activate bed compensation. The default folder and filename as for S0.\n:S2 Clear the currently-loaded bed height map\nTo define the grid, see M557.\nIn RepRapFirmware 3.2 and later, G29 runs macro file mesh.g if it exists, otherwise it behaves like G29 S0. The mesh.g file can perform other actions (e.g. homing or tool selection) and then use G29 S0 to do the probing.",
      "codes": [
        "G29"
      ],
      "id": "RepRap.G29[5]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "G29 Mesh Bed Compensation (RepRapFirmware)",
      "url": "https://reprap.org/wiki/G-code#G29_Mesh_Bed_Compensation_.28RepRapFirmware.29"
    }
  ],
  "G29.1": [
    {
      "brief": "",
      "codes": [
        "G29.1"
      ],
      "id": "RepRap.G29.1[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "G29.1: Set Z probe head offset",
      "url": "https://reprap.org/wiki/G-code#G29.1:_Set_Z_probe_head_offset"
    }
  ],
  "G29.2": [
    {
      "brief": "",
      "codes": [
        "G29.2"
      ],
      "id": "RepRap.G29.2[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "G29.2: Set Z probe head offset calculated from toolhead position",
      "url": "https://reprap.org/wiki/G-code#G29.2:_Set_Z_probe_head_offset_calculated_from_toolhead_position"
    }
  ],
  "G3": [
    {
      "brief": "",
      "codes": [
        "G2",
        "G3"
      ],
      "id": "RepRap.G3[0]",
      "parameters": [
        {
          "description": " The position to move to on the X axis",
          "label": "Xnnn",
          "optional": true,
          "tag": "X",
          "values": []
        },
        {
          "description": " The position to move to on the Y axis",
          "label": "Ynnn",
          "optional": true,
          "tag": "Y",
          "values": []
        },
        {
          "description": " The position to move to on the Z axis (optional, may not be supported in some firmwares)",
          "label": "Znnn",
          "optional": true,
          "tag": "Z",
          "values": []
        },
        {
          "description": " The point in X space from the current X position to maintain a constant distance from",
          "label": "Innn",
          "optional": true,
          "tag": "I",
          "values": []
        },
        {
          "description": " The point in Y space from the current Y position to maintain a constant distance from",
          "label": "Jnnn",
          "optional": true,
          "tag": "J",
          "values": []
        },
        {
          "description": " The amount to extrude between the starting point and ending point",
          "label": "Ennn",
          "optional": true,
          "tag": "E",
          "values": []
        },
        {
          "description": " The feedrate per minute of the move between the starting point and ending point (if supplied)",
          "label": "Fnnn",
          "optional": true,
          "tag": "F",
          "values": []
        },
        {
          "description": " The point in Z space from the current Z position to maintain a constant distance from (used only when the current plane is YZ or ZX - see G18 and G19)",
          "label": "Knnn",
          "optional": true,
          "tag": "K",
          "values": []
        },
        {
          "description": " The radius of the arc (can be used in place of I and J, may not be supported in some firmwares)",
          "label": "Rnnn",
          "optional": true,
          "tag": "R",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "G2 & G3: Controlled Arc Move",
      "url": "https://reprap.org/wiki/G-code#G2_.26_G3:_Controlled_Arc_Move"
    }
  ],
  "G30": [
    {
      "brief": "",
      "codes": [
        "G30"
      ],
      "id": "RepRap.G30[0]",
      "parameters": [
        {
          "description": " Probe point number",
          "label": "Pnnn",
          "optional": true,
          "tag": "P",
          "values": []
        },
        {
          "description": " X coordinate",
          "label": "Xnnn",
          "optional": true,
          "tag": "X",
          "values": []
        },
        {
          "description": " Y coordinate",
          "label": "Ynnn",
          "optional": true,
          "tag": "Y",
          "values": []
        },
        {
          "description": " Z coordinate",
          "label": "Znnn",
          "optional": true,
          "tag": "Z",
          "values": []
        },
        {
          "description": " Height correction",
          "label": "Hnnn",
          "optional": true,
          "tag": "H",
          "values": []
        },
        {
          "description": " Set parameter",
          "label": "Snnn",
          "optional": true,
          "tag": "S",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "G30: Single Z-Probe",
      "url": "https://reprap.org/wiki/G-code#G30:_Single_Z-Probe"
    }
  ],
  "G31": [
    {
      "brief": "",
      "codes": [
        "G31"
      ],
      "id": "RepRap.G31[0]",
      "parameters": [
        {
          "description": " Trigger value. For load cell probes (M558 P12) this is the trigger force in grams, relative to the automatic tare taken at the start of each probing move; it may be negative to trigger when the force falls to the threshold (RepRapFirmware 3.7 and later only)",
          "label": "Pnnn",
          "optional": true,
          "tag": "P",
          "values": []
        },
        {
          "description": " Probe X offset",
          "label": "Xnnn",
          "optional": true,
          "tag": "X",
          "values": []
        },
        {
          "description": " Probe Y offset",
          "label": "Ynnn",
          "optional": true,
          "tag": "Y",
          "values": []
        },
        {
          "description": " Trigger Z height",
          "label": "Znnn",
          "optional": true,
          "tag": "Z",
          "values": []
        },
        {
          "description": " Temperature coefficient(s) of trigger height",
          "label": "Cnnn",
          "optional": true,
          "tag": "C",
          "values": []
        },
        {
          "description": " Calibration temperature",
          "label": "Snnn",
          "optional": true,
          "tag": "S",
          "values": []
        },
        {
          "description": " (RepRapFirmware 1.17 and later) Z probe type to which these parameters apply, defaults to the current Z probe type as defined by M558 P parameter",
          "label": "Tnnn",
          "optional": true,
          "tag": "T",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "G31: Set or Report Current Probe status",
      "url": "https://reprap.org/wiki/G-code#G31:_Set_or_Report_Current_Probe_status"
    },
    {
      "brief": "",
      "codes": [
        "G31"
      ],
      "id": "RepRap.G31[1]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "G31: Dock Z Probe sled",
      "url": "https://reprap.org/wiki/G-code#G31:_Dock_Z_Probe_sled"
    }
  ],
  "G32": [
    {
      "brief": "",
      "codes": [
        "G32"
      ],
      "id": "RepRap.G32[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "G32: Probe Z and calculate Z plane",
      "url": "https://reprap.org/wiki/G-code#G32:_Probe_Z_and_calculate_Z_plane"
    },
    {
      "brief": "",
      "codes": [
        "G32"
      ],
      "id": "RepRap.G32[1]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "G32: Undock Z Probe sled",
      "url": "https://reprap.org/wiki/G-code#G32:_Undock_Z_Probe_sled"
    }
  ],
  "G33": [
    {
      "brief": "",
      "codes": [
        "G33"
      ],
      "id": "RepRap.G33[0]",
      "parameters": [
        {
          "description": " List distortion matrix in a report",
          "label": "L0",
          "optional": true,
          "tag": "L",
          "values": []
        },
        {
          "description": " Reset distortion matrix",
          "label": "R0",
          "optional": true,
          "tag": "R",
          "values": []
        },
        {
          "description": " Set correction for nearest point",
          "label": "X[pos] Y[pos] Z[zCorrection]",
          "optional": true,
          "tag": "X",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "G33: Measure/List/Adjust Distortion Matrix (Repetier - Redeem)",
      "url": "https://reprap.org/wiki/G-code#G33:_Measure.2FList.2FAdjust_Distortion_Matrix_.28Repetier_-_Redeem.29"
    },
    {
      "brief": "End-stops and tower angle corrections are normalized (P0); \nPerforms a 1-4-7 point calibration of delta height (P1), end-stops, delta radius (P2) and tower angle corrections (P>=3) by a least squares iteration process based on the displacement method.",
      "codes": [
        "G33"
      ],
      "id": "RepRap.G33[1]",
      "parameters": [
        {
          "description": " Number of probe points: n*n (n= 0-10), when P is omitted the default set in Configuration.h is used.",
          "label": "Pn",
          "optional": true,
          "tag": "P",
          "values": []
        },
        {
          "description": " Do not calibrate tower angle corrections (if used with P>=3); do not use the probe points near the towers, but the probe points opposite to the towers (if used with P=2)",
          "label": "T",
          "optional": true,
          "tag": "T",
          "values": []
        },
        {
          "description": " Force the iterations to stop when a standard deviation from the zero plane less then x.xx mm is achieved; when C is omitted the iterations go on until the best possible standard deviation is reached.",
          "label": "Cx.xx",
          "optional": true,
          "tag": "C",
          "values": []
        },
        {
          "description": " Force to run at least n iterations (n=1-30) and take the best result",
          "label": "Fn",
          "optional": true,
          "tag": "F",
          "values": []
        },
        {
          "description": " Verbose level: (n=0-3) 0 = dry run without calibration; 1(default) = settings at start and end; 2 = settings at all iterations; 3 = settings and probe results",
          "label": "Vn",
          "optional": true,
          "tag": "V",
          "values": []
        },
        {
          "description": " Engage the probe for each point",
          "label": "E",
          "optional": true,
          "tag": "E",
          "values": []
        },
        {
          "description": " Do not probe at the required kinematic points but at positions offseted to the probe-offsets  ",
          "label": "O",
          "optional": true,
          "tag": "O",
          "values": []
        },
        {
          "description": " Temporary reduce the size of the probe grid by the specified amount (mm) ",
          "label": "R",
          "optional": true,
          "tag": "R",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "G33: Delta Auto Calibration (Marlin 1.1.x - MK4duo)",
      "url": "https://reprap.org/wiki/G-code#G33:_Delta_Auto_Calibration_.28Marlin_1.1.x_-_MK4duo.29"
    }
  ],
  "G34": [
    {
      "brief": "Use multiple Z steppers and a probe to align Z axis connection points. See M422 for other options.",
      "codes": [
        "G34"
      ],
      "id": "RepRap.G34[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "G34: Z Stepper Auto-Align",
      "url": "https://reprap.org/wiki/G-code#G34:_Z_Stepper_Auto-Align"
    },
    {
      "brief": "",
      "codes": [
        "G34"
      ],
      "id": "RepRap.G34[1]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "G34: Calculate Delta Height from toolhead position (DELTA)",
      "url": "https://reprap.org/wiki/G-code#G34:_Calculate_Delta_Height_from_toolhead_position_.28DELTA.29"
    }
  ],
  "G38.2": [
    {
      "brief": "Monitors probe input while moving linearly towards the specified coordinates, stopping upon detecting contact or reaching specified coordinates.",
      "codes": [
        "G38.2"
      ],
      "id": "RepRap.G38.2[0]",
      "parameters": [
        {
          "description": " target X coordinate",
          "label": "Xnnn",
          "optional": true,
          "tag": "X",
          "values": []
        },
        {
          "description": " target Y coordinate",
          "label": "Ynnn",
          "optional": true,
          "tag": "Y",
          "values": []
        },
        {
          "description": " target Z coordinate",
          "label": "Znnn",
          "optional": true,
          "tag": "Z",
          "values": []
        },
        {
          "description": " Feedrate in mm/min",
          "label": "Fnnn",
          "optional": true,
          "tag": "F",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "G38.2 probe toward workpiece, stop on contact, signal error if failure",
      "url": "https://reprap.org/wiki/G-code#G38.2_probe_toward_workpiece.2C_stop_on_contact.2C_signal_error_if_failure"
    }
  ],
  "G38.3": [
    {
      "brief": "",
      "codes": [
        "G38.3"
      ],
      "id": "RepRap.G38.3[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "G38.3 probe toward workpiece, stop on contact",
      "url": "https://reprap.org/wiki/G-code#G38.3_probe_toward_workpiece.2C_stop_on_contact"
    }
  ],
  "G38.4": [
    {
      "brief": "",
      "codes": [
        "G38.4"
      ],
      "id": "RepRap.G38.4[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "G38.4 probe away from workpiece, stop on loss of contact, signal error if failure",
      "url": "https://reprap.org/wiki/G-code#G38.4_probe_away_from_workpiece.2C_stop_on_loss_of_contact.2C_signal_error_if_failure"
    }
  ],
  "G38.5": [
    {
      "brief": "",
      "codes": [
        "G38.5"
      ],
      "id": "RepRap.G38.5[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "G38.5 probe away from workpiece, stop on loss of contact",
      "url": "https://reprap.org/wiki/G-code#G38.5_probe_away_from_workpiece.2C_stop_on_loss_of_contact"
    }
  ],
  "G4": [
    {
      "brief": "",
      "codes": [
        "G4"
      ],
      "id": "Klipper.G4[0]",
      "parameters": [
        {
          "description": "",
          "label": "P<milliseconds>",
          "optional": false,
          "tag": "P",
          "values": []
        }
      ],
      "related": [],
      "source": "Klipper",
      "title": "Dwell",
      "url": "https://www.klipper3d.org/G-Codes.html#g-code-commands"
    },
    {
      "brief": "Pause the machine for a period of time.",
      "codes": [
        "G4"
      ],
      "id": "RepRap.G4[0]",
      "parameters": [
        {
          "description": " Time to wait, in milliseconds (In Teacup, P0, wait until all previous moves are finished)",
          "label": "Pnnn",
          "optional": true,
          "tag": "P",
          "values": []
        },
        {
          "description": " Time to wait, in seconds (Only on Repetier, Marlin, Prusa, Smoothieware, and RepRapFirmware 1.16 and later)",
          "label": "Snnn",
          "optional": true,
          "tag": "S",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "G4: Dwell",
      "url": "https://reprap.org/wiki/G-code#G4:_Dwell"
    }
  ],
  "G40": [
    {
      "brief": "G40 turns off cutter compensation. If tool compensation was on the next move must be a linear move and longer than the tool diameter. It is OK to turn compensation off when it is already off.\nhttp://www.linuxcnc.org/docs/2.5/html/gcode/tool_compensation.html",
      "codes": [
        "G40"
      ],
      "id": "RepRap.G40[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "G40: Compensation Off (CNC specific)",
      "url": "https://reprap.org/wiki/G-code#G40:_Compensation_Off_.28CNC_specific.29"
    }
  ],
  "G42": [
    {
      "brief": "G42 does a fast move in XY to any of the intersection points in the bed calibration grid. This is useful during calibration to align the nozzle or probe.",
      "codes": [
        "G42"
      ],
      "id": "RepRap.G42[0]",
      "parameters": [
        {
          "description": " Grid X index (zero-based). If omitted, the nearest latitude.",
          "label": "Inn",
          "optional": true,
          "tag": "I",
          "values": []
        },
        {
          "description": " Grid Y index (zero-based). If omitted, the nearest longitude.",
          "label": "Jnn",
          "optional": true,
          "tag": "J",
          "values": []
        },
        {
          "description": " Probe flag. Moves the probe to the grid point (instead of the nozzle).",
          "label": "P",
          "optional": true,
          "tag": "P",
          "values": []
        },
        {
          "description": " Feedrate (mm/min)",
          "label": "Fnnn",
          "optional": true,
          "tag": "F",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "G42: Move to Grid Point",
      "url": "https://reprap.org/wiki/G-code#G42:_Move_to_Grid_Point"
    }
  ],
  "G425": [
    {
      "brief": "This performs an automatic calibration of backlash, positional errors and nozzle offset by\ntouching the nozzle on the sides of a bed mounted, electrically conductive cube, washer or bolt.",
      "codes": [
        "G425"
      ],
      "id": "RepRap.G425[0]",
      "parameters": [
        {
          "description": " Perform calibration of backlash only.",
          "label": "B",
          "optional": true,
          "tag": "B",
          "values": []
        },
        {
          "description": " Perform calibration of toolhead only.",
          "label": "Tnnn",
          "optional": true,
          "tag": "T",
          "values": []
        },
        {
          "description": " Probe cube and print position, error, backlash and hotend offset.",
          "label": "V",
          "optional": true,
          "tag": "V",
          "values": []
        },
        {
          "description": " Uncertainty, how far to start probe away from the cube (mm)",
          "label": "Unnn",
          "optional": true,
          "tag": "U",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "G425: Perform auto-calibration with calibration cube",
      "url": "https://reprap.org/wiki/G-code#G425:_Perform_auto-calibration_with_calibration_cube"
    }
  ],
  "G53": [
    {
      "brief": "G53 refers to the native machine coordinate system, while the remaining coordinate systems are typically used to define the offset to the origin of specific parts. \nSee linuxcnc.org for more help\nNot all builds of RepRapFirmware support these commands. For those that do (e.g. Duet WiFi/Ethernet and Duet 3), from firmware version 2.02 the workplace coordinate offsets are included in the data saved to config-override.g by the M500 command.\nMarlin supports these commands when enabled with the #define CNC_COORDINATE_SYSTEMS option in Configuration_adv.h. ",
      "codes": [
        "G53",
        "G54",
        "G55",
        "G56",
        "G57",
        "G58",
        "G59"
      ],
      "id": "RepRap.G53[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "G53..59: Coordinate System Select (CNC specific)",
      "url": "https://reprap.org/wiki/G-code#G53..59:_Coordinate_System_Select_.28CNC_specific.29"
    }
  ],
  "G54": [
    {
      "brief": "G53 refers to the native machine coordinate system, while the remaining coordinate systems are typically used to define the offset to the origin of specific parts. \nSee linuxcnc.org for more help\nNot all builds of RepRapFirmware support these commands. For those that do (e.g. Duet WiFi/Ethernet and Duet 3), from firmware version 2.02 the workplace coordinate offsets are included in the data saved to config-override.g by the M500 command.\nMarlin supports these commands when enabled with the #define CNC_COORDINATE_SYSTEMS option in Configuration_adv.h. ",
      "codes": [
        "G53",
        "G54",
        "G55",
        "G56",
        "G57",
        "G58",
        "G59"
      ],
      "id": "RepRap.G54[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "G53..59: Coordinate System Select (CNC specific)",
      "url": "https://reprap.org/wiki/G-code#G53..59:_Coordinate_System_Select_.28CNC_specific.29"
    }
  ],
  "G55": [
    {
      "brief": "G53 refers to the native machine coordinate system, while the remaining coordinate systems are typically used to define the offset to the origin of specific parts. \nSee linuxcnc.org for more help\nNot all builds of RepRapFirmware support these commands. For those that do (e.g. Duet WiFi/Ethernet and Duet 3), from firmware version 2.02 the workplace coordinate offsets are included in the data saved to config-override.g by the M500 command.\nMarlin supports these commands when enabled with the #define CNC_COORDINATE_SYSTEMS option in Configuration_adv.h. ",
      "codes": [
        "G53",
        "G54",
        "G55",
        "G56",
        "G57",
        "G58",
        "G59"
      ],
      "id": "RepRap.G55[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "G53..59: Coordinate System Select (CNC specific)",
      "url": "https://reprap.org/wiki/G-code#G53..59:_Coordinate_System_Select_.28CNC_specific.29"
    }
  ],
  "G56": [
    {
      "brief": "G53 refers to the native machine coordinate system, while the remaining coordinate systems are typically used to define the offset to the origin of specific parts. \nSee linuxcnc.org for more help\nNot all builds of RepRapFirmware support these commands. For those that do (e.g. Duet WiFi/Ethernet and Duet 3), from firmware version 2.02 the workplace coordinate offsets are included in the data saved to config-override.g by the M500 command.\nMarlin supports these commands when enabled with the #define CNC_COORDINATE_SYSTEMS option in Configuration_adv.h. ",
      "codes": [
        "G53",
        "G54",
        "G55",
        "G56",
        "G57",
        "G58",
        "G59"
      ],
      "id": "RepRap.G56[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "G53..59: Coordinate System Select (CNC specific)",
      "url": "https://reprap.org/wiki/G-code#G53..59:_Coordinate_System_Select_.28CNC_specific.29"
    }
  ],
  "G57": [
    {
      "brief": "G53 refers to the native machine coordinate system, while the remaining coordinate systems are typically used to define the offset to the origin of specific parts. \nSee linuxcnc.org for more help\nNot all builds of RepRapFirmware support these commands. For those that do (e.g. Duet WiFi/Ethernet and Duet 3), from firmware version 2.02 the workplace coordinate offsets are included in the data saved to config-override.g by the M500 command.\nMarlin supports these commands when enabled with the #define CNC_COORDINATE_SYSTEMS option in Configuration_adv.h. ",
      "codes": [
        "G53",
        "G54",
        "G55",
        "G56",
        "G57",
        "G58",
        "G59"
      ],
      "id": "RepRap.G57[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "G53..59: Coordinate System Select (CNC specific)",
      "url": "https://reprap.org/wiki/G-code#G53..59:_Coordinate_System_Select_.28CNC_specific.29"
    }
  ],
  "G58": [
    {
      "brief": "G53 refers to the native machine coordinate system, while the remaining coordinate systems are typically used to define the offset to the origin of specific parts. \nSee linuxcnc.org for more help\nNot all builds of RepRapFirmware support these commands. For those that do (e.g. Duet WiFi/Ethernet and Duet 3), from firmware version 2.02 the workplace coordinate offsets are included in the data saved to config-override.g by the M500 command.\nMarlin supports these commands when enabled with the #define CNC_COORDINATE_SYSTEMS option in Configuration_adv.h. ",
      "codes": [
        "G53",
        "G54",
        "G55",
        "G56",
        "G57",
        "G58",
        "G59"
      ],
      "id": "RepRap.G58[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "G53..59: Coordinate System Select (CNC specific)",
      "url": "https://reprap.org/wiki/G-code#G53..59:_Coordinate_System_Select_.28CNC_specific.29"
    }
  ],
  "G59": [
    {
      "brief": "G53 refers to the native machine coordinate system, while the remaining coordinate systems are typically used to define the offset to the origin of specific parts. \nSee linuxcnc.org for more help\nNot all builds of RepRapFirmware support these commands. For those that do (e.g. Duet WiFi/Ethernet and Duet 3), from firmware version 2.02 the workplace coordinate offsets are included in the data saved to config-override.g by the M500 command.\nMarlin supports these commands when enabled with the #define CNC_COORDINATE_SYSTEMS option in Configuration_adv.h. ",
      "codes": [
        "G53",
        "G54",
        "G55",
        "G56",
        "G57",
        "G58",
        "G59"
      ],
      "id": "RepRap.G59[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "G53..59: Coordinate System Select (CNC specific)",
      "url": "https://reprap.org/wiki/G-code#G53..59:_Coordinate_System_Select_.28CNC_specific.29"
    }
  ],
  "G6": [
    {
      "brief": "With DIRECT_STEPPING enabled Marlin can receive low-level stepper movement commands from a host device (e.g., OctoPrint with a plugin) in a compact binary format, so all acceleration and other motion tuning can be done on the host side.\nThe commands are routed directly to page storage on the printer by a \"page manager\" system on the host side. The page manager operates in parallel with the usual G-code commands over the USB serial connection. The host is thus able to load data onto the machine quickly alongside regular G-code processing.\nThe G6 command triggers the movements stored in the pages by referencing the corresponding page. Depending on the format, direction arguments may also be needed in the G6 command.\nRequires Step Daemon by @ColinRGodsey. See the Direct Stepping article for more information.",
      "codes": [
        "G6"
      ],
      "id": "RepRap.G6[0]",
      "parameters": [
        {
          "description": " Set page index",
          "label": "I(index)",
          "optional": true,
          "tag": "I",
          "values": []
        },
        {
          "description": " Step rate per second. Last value is cached for future invocations.",
          "label": "R(rate)",
          "optional": true,
          "tag": "R",
          "values": []
        },
        {
          "description": " Number of steps to take. Defaults to max steps.",
          "label": "S(rate)",
          "optional": true,
          "tag": "S",
          "values": []
        },
        {
          "description": " 1 for positive, 0 for negative. Last value is cached for future invocations. Not used for directional formats.",
          "label": "X(direction)",
          "optional": true,
          "tag": "X",
          "values": []
        },
        {
          "description": " 1 for positive, 0 for negative. Last value is cached for future invocations. Not used for directional formats.",
          "label": "Y(direction)",
          "optional": true,
          "tag": "Y",
          "values": []
        },
        {
          "description": " 1 for positive, 0 for negative. Last value is cached for future invocations. Not used for directional formats.",
          "label": "Z(direction)",
          "optional": true,
          "tag": "Z",
          "values": []
        },
        {
          "description": " 1 for positive, 0 for negative. Last value is cached for future invocations. Not used for directional formats.",
          "label": "E(direction)",
          "optional": true,
          "tag": "E",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "G6: External Motion Control (Marlin)",
      "url": "https://reprap.org/wiki/G-code#G6:_External_Motion_Control_.28Marlin.29"
    },
    {
      "brief": "Perform a direct, uninterpolated, and non-kinematic synchronized move of one or more steppers directly. Units may be linear (e.g., mm or inches on DELTA) or specified in degrees (SCARA). This command is useful for initialization, diagnostics, and calibration, and should be disabled on production equipment. This type of move can be potentially dangerous, especially for deltabots, so implementations should do their best to limit movement to prevent twerking and damaging the carriage assembly.",
      "codes": [
        "G6"
      ],
      "id": "RepRap.G6[1]",
      "parameters": [
        {
          "description": " Stepper A position or angle",
          "label": "Annn",
          "optional": true,
          "tag": "A",
          "values": []
        },
        {
          "description": " Stepper B position or angle",
          "label": "Bnnn",
          "optional": true,
          "tag": "B",
          "values": []
        },
        {
          "description": " Stepper C position or angle",
          "label": "Cnnn",
          "optional": true,
          "tag": "C",
          "values": []
        },
        {
          "description": " Relative move flag",
          "label": "R",
          "optional": true,
          "tag": "R",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "G6: Direct Stepper Move (Druid)",
      "url": "https://reprap.org/wiki/G-code#G6:_Direct_Stepper_Move_.28Druid.29"
    }
  ],
  "G60": [
    {
      "brief": "Use this command to save the current position to a memory slot, restore (and move to) a saved position, or delete a previously-saved position. When moving to a saved position, you can choose which axes to move, and some firmwares allow you to specify an offset distance for each axis. See usage notes for each firmware below.",
      "codes": [
        "G60"
      ],
      "id": "RepRap.G60[0]",
      "parameters": [
        {
          "description": " <nn> specifies a memory slot # (0-based) to save into (default 0)",
          "label": "Snn",
          "optional": true,
          "tag": "S",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "G60: Save / Restore position",
      "url": "https://reprap.org/wiki/G-code#G60:_Save_.2F_Restore_position"
    }
  ],
  "G61": [
    {
      "brief": "Use this command to restore (and move to) a saved position, optionally specifying which axes to restore, with an optional offset for each axis.",
      "codes": [
        "G61"
      ],
      "id": "RepRap.G61[0]",
      "parameters": [
        {
          "description": " <nn> specifies memory slot # (0-based) to restore from (default 0)",
          "label": "Snn",
          "optional": true,
          "tag": "S",
          "values": []
        },
        {
          "description": "",
          "label": "G61 Snn Fnnn X Y Z E",
          "optional": true,
          "tag": "G",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "G61: Restore saved position",
      "url": "https://reprap.org/wiki/G-code#G61:_Restore_saved_position"
    }
  ],
  "G68": [
    {
      "brief": "",
      "codes": [
        "G68"
      ],
      "id": "RepRap.G68[0]",
      "parameters": [
        {
          "description": " Centre coordinates to rotate about",
          "label": "Xnnn, Ynnn...",
          "optional": true,
          "tag": "X",
          "values": []
        },
        {
          "description": " first centre coordinate in the selected plane (e.g. equivalent to Xnnn if the selected plane is XY)",
          "label": "Annn",
          "optional": true,
          "tag": "A",
          "values": []
        },
        {
          "description": " second centre coordinate in the selected plane (e.g. equivalent to Ynnn if the selected plane is XY)",
          "label": "Bnnn",
          "optional": true,
          "tag": "B",
          "values": []
        },
        {
          "description": " angle to rotate in degrees. Positive angles rotate anticlockwise when viewing the selected plane from above.",
          "label": "Rnnn",
          "optional": true,
          "tag": "R",
          "values": []
        },
        {
          "description": " if this parameter is present, the R parameter is added to the existing rotation instead of being absolute",
          "label": "I",
          "optional": true,
          "tag": "I",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "G68: Coordinate rotation",
      "url": "https://reprap.org/wiki/G-code#G68:_Coordinate_rotation"
    }
  ],
  "G69": [
    {
      "brief": "",
      "codes": [
        "G69"
      ],
      "id": "RepRap.G69[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "G69: Cancel coordinate rotation",
      "url": "https://reprap.org/wiki/G-code#G69:_Cancel_coordinate_rotation"
    }
  ],
  "G75": [
    {
      "brief": "Show/print PINDA temperature interpolating.",
      "codes": [
        "G75"
      ],
      "id": "RepRap.G75[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "G75: Print temperature interpolation",
      "url": "https://reprap.org/wiki/G-code#G75:_Print_temperature_interpolation"
    }
  ],
  "G76": [
    {
      "brief": "This G-code is used to calibrate the temperature drift of the PINDA (inductive Sensor).\nThe PINDAv2 sensor has a built-in thermistor which has the advantage that the calibration can be done once for all materials.\nThe Original i3 Prusa MK2/s uses PINDAv1 and this calibration improves the temperature drift, but not as good as the PINDAv2.",
      "codes": [
        "G76"
      ],
      "id": "RepRap.G76[0]",
      "parameters": [
        {
          "description": " Calibrate bed only ",
          "label": "B",
          "optional": true,
          "tag": "B",
          "values": []
        },
        {
          "description": " Calibrate probe only ",
          "label": "P",
          "optional": true,
          "tag": "P",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "G76: PINDA probe temperature calibration",
      "url": "https://reprap.org/wiki/G-code#G76:_PINDA_probe_temperature_calibration"
    }
  ],
  "G80": [
    {
      "brief": "It cancel canned cycle modal motion.\nG80 is part of modal group 1, so programming any other G code from modal group 1 will also cancel the canned cycle.",
      "codes": [
        "G80"
      ],
      "id": "RepRap.G80[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "G80: Cancel Canned Cycle (CNC specific)",
      "url": "https://reprap.org/wiki/G-code#G80:_Cancel_Canned_Cycle_.28CNC_specific.29"
    },
    {
      "brief": "Default 3x3 grid can be changed on MK2.5/s and MK3/s to 7x7 grid.",
      "codes": [
        "G80"
      ],
      "id": "RepRap.G80[1]",
      "parameters": [
        {
          "description": " Number of mesh points on x axis. Default is 3. Valid values are 3 and 7.",
          "label": "N",
          "optional": true,
          "tag": "N",
          "values": []
        },
        {
          "description": " Probe retry counts. Default is value stored in EEPROM. Valid values are 1 to 10.",
          "label": "C",
          "optional": true,
          "tag": "C",
          "values": []
        },
        {
          "description": " Return to origin. Default is 1. Valid values are 0 (false) and 1 (true). ",
          "label": "O",
          "optional": true,
          "tag": "O",
          "values": []
        },
        {
          "description": " Use magnet compensation. Will only be used if number of mesh points is set to 7. Default is value stored in EEPROM. Valid values are 0 (false) and 1 (true). ",
          "label": "M",
          "optional": true,
          "tag": "M",
          "values": []
        },
        {
          "description": " Left Bed Level correct value in um.",
          "label": "L",
          "optional": true,
          "tag": "L",
          "values": []
        },
        {
          "description": " Right Bed Level correct value in um.",
          "label": "R",
          "optional": true,
          "tag": "R",
          "values": []
        },
        {
          "description": " Front Bed Level correct value in um.",
          "label": "F",
          "optional": true,
          "tag": "F",
          "values": []
        },
        {
          "description": " Back Bed Level correct value in um.",
          "label": "B",
          "optional": true,
          "tag": "B",
          "values": []
        },
        {
          "description": " area lower left point X coordinate ",
          "label": "X",
          "optional": true,
          "tag": "X",
          "values": []
        },
        {
          "description": " area lower left point Y coordinate ",
          "label": "Y",
          "optional": true,
          "tag": "Y",
          "values": []
        },
        {
          "description": " area width (on X axis) ",
          "label": "W",
          "optional": true,
          "tag": "W",
          "values": []
        },
        {
          "description": " area height (on Y axis) ",
          "label": "H",
          "optional": true,
          "tag": "H",
          "values": []
        },
        {
          "description": " Probe retries. Default 3 max. 10 ",
          "label": "R",
          "optional": true,
          "tag": "R",
          "values": []
        },
        {
          "description": " Verbosity level 1=low, 10=mid, 20=high.It can be only used if firmware has been compiled with SUPPORT_VERBOSITY active. ",
          "label": "V",
          "optional": true,
          "tag": "V",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "G80: Mesh-based Z probe",
      "url": "https://reprap.org/wiki/G-code#G80:_Mesh-based_Z_probe"
    }
  ],
  "G81": [
    {
      "brief": "Prints mesh bed leveling status and bed profile if activated.",
      "codes": [
        "G81"
      ],
      "id": "RepRap.G81[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "G81: Mesh bed leveling status",
      "url": "https://reprap.org/wiki/G-code#G81:_Mesh_bed_leveling_status"
    }
  ],
  "G82": [
    {
      "brief": "WARNING! USE WITH CAUTION! If you'll try to probe where is no leveling pad, nasty things can happen!",
      "codes": [
        "G82"
      ],
      "id": "RepRap.G82[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "G82: Single Z probe at current location",
      "url": "https://reprap.org/wiki/G-code#G82:_Single_Z_probe_at_current_location"
    }
  ],
  "G83": [
    {
      "brief": "",
      "codes": [
        "G83"
      ],
      "id": "RepRap.G83[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "G83: Babystep in Z and store to EEPROM",
      "url": "https://reprap.org/wiki/G-code#G83:_Babystep_in_Z_and_store_to_EEPROM"
    }
  ],
  "G84": [
    {
      "brief": "",
      "codes": [
        "G84"
      ],
      "id": "RepRap.G84[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "G84: UNDO Babystep Z (move Z axis back)",
      "url": "https://reprap.org/wiki/G-code#G84:_UNDO_Babystep_Z_.28move_Z_axis_back.29"
    }
  ],
  "G85": [
    {
      "brief": "",
      "codes": [
        "G85"
      ],
      "id": "RepRap.G85[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "G85: Pick best babystep",
      "url": "https://reprap.org/wiki/G-code#G85:_Pick_best_babystep"
    }
  ],
  "G86": [
    {
      "brief": "This G-code will be performed at the start of a calibration script.",
      "codes": [
        "G86"
      ],
      "id": "RepRap.G86[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "G86: Disable babystep correction after home",
      "url": "https://reprap.org/wiki/G-code#G86:_Disable_babystep_correction_after_home"
    }
  ],
  "G87": [
    {
      "brief": "This G-code will be performed at the end of a calibration script.",
      "codes": [
        "G87"
      ],
      "id": "RepRap.G87[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "G87: Enable babystep correction after home",
      "url": "https://reprap.org/wiki/G-code#G87:_Enable_babystep_correction_after_home"
    }
  ],
  "G88": [
    {
      "brief": "",
      "codes": [
        "G88"
      ],
      "id": "RepRap.G88[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "G88: Reserved",
      "url": "https://reprap.org/wiki/G-code#G88:_Reserved"
    }
  ],
  "G90": [
    {
      "brief": "",
      "codes": [
        "G90"
      ],
      "id": "Klipper.G90[0]",
      "parameters": [],
      "related": [],
      "source": "Klipper",
      "title": "Use absolute/relative coordinates",
      "url": "https://www.klipper3d.org/G-Codes.html#g-code-commands"
    },
    {
      "brief": "",
      "codes": [
        "G90"
      ],
      "id": "RepRap.G90[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "G90: Set to Absolute Positioning",
      "url": "https://reprap.org/wiki/G-code#G90:_Set_to_Absolute_Positioning"
    }
  ],
  "G91": [
    {
      "brief": "",
      "codes": [
        "G91"
      ],
      "id": "Klipper.G91[0]",
      "parameters": [],
      "related": [],
      "source": "Klipper",
      "title": "Use absolute/relative coordinates",
      "url": "https://www.klipper3d.org/G-Codes.html#g-code-commands"
    },
    {
      "brief": "",
      "codes": [
        "G91"
      ],
      "id": "RepRap.G91[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "G91: Set to Relative Positioning",
      "url": "https://reprap.org/wiki/G-code#G91:_Set_to_Relative_Positioning"
    }
  ],
  "G92": [
    {
      "brief": "",
      "codes": [
        "G92"
      ],
      "id": "Klipper.G92[0]",
      "parameters": [
        {
          "description": "",
          "label": "[X<pos>]",
          "optional": true,
          "tag": "X",
          "values": []
        },
        {
          "description": "",
          "label": "[Y<pos>]",
          "optional": true,
          "tag": "Y",
          "values": []
        },
        {
          "description": "",
          "label": "[Z<pos>]",
          "optional": true,
          "tag": "Z",
          "values": []
        },
        {
          "description": "",
          "label": "[E<pos>]",
          "optional": true,
          "tag": "E",
          "values": []
        }
      ],
      "related": [],
      "source": "Klipper",
      "title": "Set position",
      "url": "https://www.klipper3d.org/G-Codes.html#g-code-commands"
    },
    {
      "brief": "",
      "codes": [
        "G92"
      ],
      "id": "RepRap.G92[0]",
      "parameters": [
        {
          "description": " new X axis position",
          "label": "Xnnn",
          "optional": true,
          "tag": "X",
          "values": []
        },
        {
          "description": " new Y axis position",
          "label": "Ynnn",
          "optional": true,
          "tag": "Y",
          "values": []
        },
        {
          "description": " new Z axis position",
          "label": "Znnn",
          "optional": true,
          "tag": "Z",
          "values": []
        },
        {
          "description": " new extruder position",
          "label": "Ennn",
          "optional": true,
          "tag": "E",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "G92: Set Position",
      "url": "https://reprap.org/wiki/G-code#G92:_Set_Position"
    }
  ],
  "G92.x": [
    {
      "brief": "",
      "codes": [
        "G92.x"
      ],
      "id": "RepRap.G92.x[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "G92.x: Reset Coordinate System Offsets (CNC specific)",
      "url": "https://reprap.org/wiki/G-code#G92.x:_Reset_Coordinate_System_Offsets_.28CNC_specific.29"
    }
  ],
  "G93": [
    {
      "brief": "G93 is Inverse Time Mode. In inverse time feed rate mode, an F word means the move should be completed in (one divided by the F number) minutes.\nFor example, F2.0 means the move should be completed in a half a minute.\nWhen the inverse time feed rate mode is active, an F word must appear on every line which has a G1, G2, or G3 motion, and an F word on a line that does not have G1, G2, or G3 is ignored. Being in inverse time feed rate mode does not affect G0 (rapid move) motions.",
      "codes": [
        "G93"
      ],
      "id": "RepRap.G93[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "G93: Feed Rate Mode (Inverse Time Mode) (CNC specific)",
      "url": "https://reprap.org/wiki/G-code#G93:_Feed_Rate_Mode_.28Inverse_Time_Mode.29_.28CNC_specific.29"
    }
  ],
  "G94": [
    {
      "brief": "G94 is Units per Minute Mode. In units per minute feed mode, an F word is interpreted to mean the controlled point should move at a certain number of inches per minute, millimeters per minute, or degrees per minute, depending upon what length units are being used and which axis or axes are moving.",
      "codes": [
        "G94"
      ],
      "id": "RepRap.G94[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "G94: Feed Rate Mode (Units per Minute) (CNC specific)",
      "url": "https://reprap.org/wiki/G-code#G94:_Feed_Rate_Mode_.28Units_per_Minute.29_.28CNC_specific.29"
    }
  ],
  "G98": [
    {
      "brief": "Enable Prusa-specific Farm functions and g-code.",
      "codes": [
        "G98"
      ],
      "id": "RepRap.G98[0]",
      "parameters": [
        {
          "description": "",
          "label": "Ping",
          "optional": true,
          "tag": "P",
          "values": []
        },
        {
          "description": "                    Prints revision of the printer.",
          "label": "PRN",
          "optional": true,
          "tag": "P",
          "values": []
        },
        {
          "description": "                    Prints fan details.",
          "label": "FAN",
          "optional": true,
          "tag": "F",
          "values": []
        },
        {
          "description": "                     Prints farm number.",
          "label": "fn",
          "optional": true,
          "tag": "f",
          "values": []
        },
        {
          "description": "",
          "label": "thx",
          "optional": true,
          "tag": "t",
          "values": []
        },
        {
          "description": "                   Resets UVLO aka Power Panic and continues SD print.",
          "label": "uvlo",
          "optional": true,
          "tag": "u",
          "values": []
        },
        {
          "description": "        Filament sensor recover - restore print and continue.",
          "label": "fsensor_recover",
          "optional": true,
          "tag": "f",
          "values": []
        },
        {
          "description": "                 Reset MMU.",
          "label": "MMURES",
          "optional": true,
          "tag": "M",
          "values": []
        },
        {
          "description": "                  Resets Printer.",
          "label": "Reset",
          "optional": true,
          "tag": "R",
          "values": []
        },
        {
          "description": "                     ??? get file version. ???",
          "label": "fv",
          "optional": true,
          "tag": "f",
          "values": []
        },
        {
          "description": "                    M28 write to SD.",
          "label": "M28",
          "optional": true,
          "tag": "M",
          "values": []
        },
        {
          "description": "                     Get serial number from 32U2 processor. Typical format of S/N is:CZPX0917X003XC13518",
          "label": "SN",
          "optional": true,
          "tag": "S",
          "values": []
        },
        {
          "description": "                    Prints firmware version.",
          "label": "Fir",
          "optional": true,
          "tag": "F",
          "values": []
        },
        {
          "description": "                    Prints filament size, elelectronics, nozzle type.",
          "label": "Rev",
          "optional": true,
          "tag": "R",
          "values": []
        },
        {
          "description": "                   Reset the language.",
          "label": "Lang",
          "optional": true,
          "tag": "L",
          "values": []
        },
        {
          "description": "                     ??? maybe resets Live Z values to 0 ???",
          "label": "Lz",
          "optional": true,
          "tag": "L",
          "values": []
        },
        {
          "description": "                   Kick farm link timer.",
          "label": "Beat",
          "optional": true,
          "tag": "B",
          "values": []
        },
        {
          "description": "                     Full factory reset.",
          "label": "FR",
          "optional": true,
          "tag": "F",
          "values": []
        },
        {
          "description": " Set nozzle diameter.",
          "label": "nozzle set 'diameter' ",
          "optional": true,
          "tag": "n",
          "values": []
        },
        {
          "description": "     Check nozzle diameter.",
          "label": "nozzle D'diameter'",
          "optional": true,
          "tag": "n",
          "values": []
        },
        {
          "description": "                 Print nozzle diameter",
          "label": "nozzle",
          "optional": true,
          "tag": "n",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "G98: Activate farm mode",
      "url": "https://reprap.org/wiki/G-code#G98:_Activate_farm_mode"
    }
  ],
  "G99": [
    {
      "brief": "",
      "codes": [
        "G99"
      ],
      "id": "RepRap.G99[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "G99: Deactivate farm mode",
      "url": "https://reprap.org/wiki/G-code#G99:_Deactivate_farm_mode"
    }
  ],
  "GET_CURRENT_SKEW": [
    {
      "brief": "Reports the current printer skew for each plane in both radians and degrees. The skew is calculated based on parameters provided via the SET_SKEW gcode.",
      "codes": [
        "GET_CURRENT_SKEW"
      ],
      "id": "Klipper.GET_CURRENT_SKEW[0]",
      "parameters": [],
      "related": [],
      "source": "Klipper",
      "title": "[skew_correction]",
      "url": "https://www.klipper3d.org/G-Codes.html#get_current_skew"
    }
  ],
  "GET_POSITION": [
    {
      "brief": "Return information on the current location of the toolhead. See the developer documentation of GET_POSITION output for more information.",
      "codes": [
        "GET_POSITION"
      ],
      "id": "Klipper.GET_POSITION[0]",
      "parameters": [],
      "related": [],
      "source": "Klipper",
      "title": "[gcode_move]",
      "url": "https://www.klipper3d.org/G-Codes.html#get_position"
    }
  ],
  "GET_RETRACTION": [
    {
      "brief": "Queries the current parameters used by firmware retraction and displays them on the terminal.",
      "codes": [
        "GET_RETRACTION"
      ],
      "id": "Klipper.GET_RETRACTION[0]",
      "parameters": [],
      "related": [],
      "source": "Klipper",
      "title": "[firmware_retraction]",
      "url": "https://www.klipper3d.org/G-Codes.html#get_retraction"
    }
  ],
  "HELP": [
    {
      "brief": "Report the list of available extended G-Code commands.",
      "codes": [
        "HELP"
      ],
      "id": "Klipper.HELP[0]",
      "parameters": [],
      "related": [],
      "source": "Klipper",
      "title": "[gcode]",
      "url": "https://www.klipper3d.org/G-Codes.html#help"
    }
  ],
  "INIT_TMC": [
    {
      "brief": "This command will initialize the TMC registers. Needed to re-enable the driver if power to the chip is turned off then back on.",
      "codes": [
        "INIT_TMC"
      ],
      "id": "Klipper.INIT_TMC[0]",
      "parameters": [
        {
          "description": "",
          "label": "STEPPER=<name>",
          "optional": false,
          "tag": "STEPPER",
          "values": []
        }
      ],
      "related": [],
      "source": "Klipper",
      "title": "[tmcXXXX]",
      "url": "https://www.klipper3d.org/G-Codes.html#init_tmc"
    }
  ],
  "LDC_CALIBRATE_DRIVE_CURRENT": [
    {
      "brief": "This tool will calibrate the ldc1612 DRIVE_CURRENT0 register. Prior to using this tool, move the sensor so that it is near the center of the bed and about 20mm above the bed surface. Run this command to determine an appropriate DRIVE_CURRENT for the sensor. After running this command use the SAVE_CONFIG command to store that new setting in the printer.cfg config file.",
      "codes": [
        "LDC_CALIBRATE_DRIVE_CURRENT"
      ],
      "id": "Klipper.LDC_CALIBRATE_DRIVE_CURRENT[0]",
      "parameters": [
        {
          "description": "",
          "label": "CHIP=<config_name>",
          "optional": false,
          "tag": "CHIP",
          "values": []
        }
      ],
      "related": [],
      "source": "Klipper",
      "title": "[probe_eddy_current]",
      "url": "https://www.klipper3d.org/G-Codes.html#ldc_calibrate_drive_current"
    }
  ],
  "M0": [
    {
      "brief": "",
      "codes": [
        "M0"
      ],
      "id": "RepRap.M0[0]",
      "parameters": [
        {
          "description": " Time to wait, in milliseconds",
          "label": "Pnnn",
          "optional": true,
          "tag": "P",
          "values": []
        },
        {
          "description": " Time to wait, in seconds",
          "label": "Snnn",
          "optional": true,
          "tag": "S",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M0: Stop or Unconditional stop",
      "url": "https://reprap.org/wiki/G-code#M0:_Stop_or_Unconditional_stop"
    }
  ],
  "M1": [
    {
      "brief": "",
      "codes": [
        "M1"
      ],
      "id": "RepRap.M1[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M1: Sleep or Conditional stop",
      "url": "https://reprap.org/wiki/G-code#M1:_Sleep_or_Conditional_stop"
    }
  ],
  "M10": [
    {
      "brief": "",
      "codes": [
        "M10"
      ],
      "id": "RepRap.M10[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M10: Vacuum On (CNC specific)",
      "url": "https://reprap.org/wiki/G-code#M10:_Vacuum_On_.28CNC_specific.29"
    }
  ],
  "M101": [
    {
      "brief": "In Teacup firmware:\nIf a DC extruder is present, turn that on. Else, undo filament retraction, which means, make the extruder ready for extrusion. Complement to M103.\nIn BFB/RapMan:\nTurn extruder on (forward/filament in).\nIn RepRapFirmware: undo filament retraction. The length and speed are set by the M207 command. RepRapFirmware supports this command for compatibility with Simplify3D.\nIn other firmwares:\nDeprecated. Regarding filament retraction, see G10, G11, M207, M208, M227, M228, M229.",
      "codes": [
        "M101"
      ],
      "id": "RepRap.M101[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M101: Turn extruder 1 on (Forward), Undo Retraction",
      "url": "https://reprap.org/wiki/G-code#M101:_Turn_extruder_1_on_.28Forward.29.2C_Undo_Retraction"
    }
  ],
  "M102": [
    {
      "brief": "In BFB/RapMan firmware:\nTurn extruder on Reverse (Still to add)",
      "codes": [
        "M102"
      ],
      "id": "RepRap.M102[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M102: Turn extruder 1 on (Reverse)",
      "url": "https://reprap.org/wiki/G-code#M102:_Turn_extruder_1_on_.28Reverse.29"
    },
    {
      "brief": "For Marlin's BD_SENSOR option, configure the sensor.\n: M102 S<10ths> : Set adjustable Z height in 10ths of a mm (e.g., 'M102 S4' enables adjusting for Z <= 0.4mm.)\n: M102 S0 : Disable adjustable Z height.",
      "codes": [
        "M102"
      ],
      "id": "RepRap.M102[1]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M102: Configure Distance Sensor",
      "url": "https://reprap.org/wiki/G-code#M102:_Configure_Distance_Sensor"
    }
  ],
  "M103": [
    {
      "brief": "In Teacup firmware:\nIf a DC extruder is present, turn that off. Else, retract the filament in the hope to prevent nozzle drooling. Complement to M101.\nIn BFB/RapMan firmware:\nTurn extruder off.\nIn RepRapFirmware: retract filament. The length and speed are set by the M207 command. RepRapFirmware supports this command for compatibility with Simplify3D.\nIn other firmwares: Deprecated. Regarding filament retraction, see G10, G11, M207, M208, M227, M228, M229.",
      "codes": [
        "M103"
      ],
      "id": "RepRap.M103[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M103: Turn all extruders off, Extruder Retraction",
      "url": "https://reprap.org/wiki/G-code#M103:_Turn_all_extruders_off.2C_Extruder_Retraction"
    }
  ],
  "M104": [
    {
      "brief": "",
      "codes": [
        "M104"
      ],
      "id": "Klipper.M104[0]",
      "parameters": [
        {
          "description": "",
          "label": "[T<index>]",
          "optional": true,
          "tag": "T",
          "values": []
        },
        {
          "description": "",
          "label": "[S<temperature>]",
          "optional": true,
          "tag": "S",
          "values": []
        }
      ],
      "related": [],
      "source": "Klipper",
      "title": "Set extruder temperature",
      "url": "https://www.klipper3d.org/G-Codes.html#g-code-commands"
    },
    {
      "brief": "",
      "codes": [
        "M104"
      ],
      "id": "RepRap.M104[0]",
      "parameters": [
        {
          "description": " Use fan for cooling (Buddy only)",
          "label": "C",
          "optional": true,
          "tag": "C",
          "values": []
        },
        {
          "description": " Display temperature (Buddy only)",
          "label": "Dnnn",
          "optional": true,
          "tag": "D",
          "values": []
        },
        {
          "description": " Target temperature",
          "label": "Snnn",
          "optional": true,
          "tag": "S",
          "values": []
        },
        {
          "description": " Idle temperature (Only MK4duo)",
          "label": "Rnnn",
          "optional": true,
          "tag": "R",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M104: Set Extruder Temperature",
      "url": "https://reprap.org/wiki/G-code#M104:_Set_Extruder_Temperature"
    },
    {
      "brief": "See Marlin Wiki. In Marlin Firmware, using M104 with no parameters will turn off the heater for the current extruder. This is also the case for M104 S without a number after the S parameter.",
      "codes": [
        "M104"
      ],
      "id": "RepRap.M104[1]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M104 in Marlin Firmware",
      "url": "https://reprap.org/wiki/G-code#M104_in_Marlin_Firmware"
    },
    {
      "brief": "In Teacup Firmware, M104 can be additionally used to handle all devices using a temperature sensor. It supports the additional P parameter, which is a zero-based index into the list of sensors in config.h. For devices without a temp sensor, see  M106.",
      "codes": [
        "M104"
      ],
      "id": "RepRap.M104[2]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M104 in Teacup Firmware",
      "url": "https://reprap.org/wiki/G-code#M104_in_Teacup_Firmware"
    },
    {
      "brief": "RepRapFirmware and some other firmwares support the optional T parameter (as generated by slic3r) to specify which tool the command applies to.",
      "codes": [
        "M104"
      ],
      "id": "RepRap.M104[3]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M104 in RepRapFirmware and Klipper",
      "url": "https://reprap.org/wiki/G-code#M104_in_RepRapFirmware_and_Klipper"
    }
  ],
  "M105": [
    {
      "brief": "",
      "codes": [
        "M105"
      ],
      "id": "Klipper.M105[0]",
      "parameters": [],
      "related": [],
      "source": "Klipper",
      "title": "Get extruder temperature",
      "url": "https://www.klipper3d.org/G-Codes.html#g-code-commands"
    },
    {
      "brief": "",
      "codes": [
        "M105"
      ],
      "id": "RepRap.M105[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M105: Get Extruder Temperature",
      "url": "https://reprap.org/wiki/G-code#M105:_Get_Extruder_Temperature"
    }
  ],
  "M106": [
    {
      "brief": "",
      "codes": [
        "M106"
      ],
      "id": "Klipper.M106[0]",
      "parameters": [
        {
          "description": "",
          "label": "S<value>",
          "optional": false,
          "tag": "S",
          "values": []
        }
      ],
      "related": [],
      "source": "Klipper",
      "title": "Set fan speed",
      "url": "https://www.klipper3d.org/G-Codes.html#g-code-commands"
    },
    {
      "brief": "",
      "codes": [
        "M106"
      ],
      "id": "RepRap.M106[0]",
      "parameters": [
        {
          "description": " Fan number (optional, defaults to 0)",
          "label": "Pnnn",
          "optional": true,
          "tag": "P",
          "values": []
        },
        {
          "description": " Fan speed (0 to 255; RepRapFirmware also accepts 0.0 to 1.0))",
          "label": "Snnn",
          "optional": true,
          "tag": "S",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M106: Fan On",
      "url": "https://reprap.org/wiki/G-code#M106:_Fan_On"
    },
    {
      "brief": "If an S parameter is provided but no other parameter is present, then the speeds of the print cooling fans associated with the current tool will be set (see the F parameter in the M563 command). If no tool is active then the speed of Fan 0 will be set. Either way, the speed is remembered so that it can be recalled using the R2 parameter (see below).\nIf no S parameter is given but the R1 parameter is used, the fan speed when the print was last paused will be set. If the R2 parameter is used, then the speeds of the print cooling fans associated with the current tool will be set to the remembered value (see above).\nThe T and H parameters allow a fan to be configured to operate in thermostatic mode, for example to use one of the fan channels to control the hot end fan. In this mode the fan will be fully on when the temperature of any of the heaters listed in the H parameter is at or above the trigger temperature set by the T parameter, and off otherwise. Thermostatic mode can be disabled using parameter H-1.\nThe B parameter sets the time for which the fan will be operated at full PWM when started from cold, to allow low fan speeds t be used. A value of 0.1 seconds is usually sufficient.\nThe L parameter defines the minimum PWM value that is usable with this fan. If a lower value is commanded that is not zero, it will be rounded up to this value.\nThe X parameter defines the maximum PWM value that is allowed for this fan. If a higher value is commanded, it will be rounded down to this value.\nThe I parameter causes the fan output signal to be inverted if its value is greater than zero. This makes the cooling fan output suitable for feeding the PWM input of a 4-wire fan via a diode. If the parameter is present and zero, the output is not inverted. If the I parameter is negative then in RRF 1.16 and later the fan is disabled, which frees up the pin for use as a general purpose I/O pin that can be controlled using M42.",
      "codes": [
        "M106"
      ],
      "id": "RepRap.M106[1]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M106 in RepRapFirmware",
      "url": "https://reprap.org/wiki/G-code#M106_in_RepRapFirmware"
    },
    {
      "brief": "Additionally to the above, Teacup Firmware uses M106 to control general devices. It supports the additional P parameter, which is an zero-based index into the list of heaters/devices in config.h.",
      "codes": [
        "M106"
      ],
      "id": "RepRap.M106[2]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M106 in Teacup Firmware",
      "url": "https://reprap.org/wiki/G-code#M106_in_Teacup_Firmware"
    }
  ],
  "M107": [
    {
      "brief": "",
      "codes": [
        "M107"
      ],
      "id": "Klipper.M107[0]",
      "parameters": [],
      "related": [],
      "source": "Klipper",
      "title": "Turn fan off",
      "url": "https://www.klipper3d.org/G-Codes.html#g-code-commands"
    },
    {
      "brief": "Deprecated in Teacup firmware and in RepRapFirmware. Use M106 S0 instead.",
      "codes": [
        "M107"
      ],
      "id": "RepRap.M107[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M107: Fan Off",
      "url": "https://reprap.org/wiki/G-code#M107:_Fan_Off"
    }
  ],
  "M108": [
    {
      "brief": "Breaks out of an M109 or M190 wait-for-temperature loop, continuing the print job. Use this command with caution! If cold extrusion prevention is enabled (see M302) and the temperature is too low, this will start \"printing\" without extrusion. If cold extrusion prevention is disabled and the hot-end temperature is too low, the extruder may jam.\nThis command was introduced in Marlin 1.1.0. As with other emergency commands [e.g., M112] this requires the host to leave space in the command buffer, or the command won't be executed until later.\nRecent versions of Marlin introduce EMERGENCY_PARSER, which overcomes the buffer limitation by watching the incoming serial stream. Commands M108, M112, M410, and M876 can all be intercepted by the emergency parser, so it is recommended to enable this feature.",
      "codes": [
        "M108"
      ],
      "id": "RepRap.M108[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M108: Cancel Heating",
      "url": "https://reprap.org/wiki/G-code#M108:_Cancel_Heating"
    },
    {
      "brief": "Sets speed of extruder motor.\n(Deprecated in FiveD firmware, see M113)",
      "codes": [
        "M108"
      ],
      "id": "RepRap.M108[1]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M108: Set Extruder Speed (BFB)",
      "url": "https://reprap.org/wiki/G-code#M108:_Set_Extruder_Speed_.28BFB.29"
    }
  ],
  "M109": [
    {
      "brief": "",
      "codes": [
        "M109"
      ],
      "id": "Klipper.M109[0]",
      "parameters": [
        {
          "description": "",
          "label": "[T<index>]",
          "optional": true,
          "tag": "T",
          "values": []
        },
        {
          "description": "",
          "label": "S<temperature>",
          "optional": false,
          "tag": "S",
          "values": []
        }
      ],
      "related": [],
      "source": "Klipper",
      "title": "Set extruder temperature and wait",
      "url": "https://www.klipper3d.org/G-Codes.html#g-code-commands"
    },
    {
      "brief": "",
      "codes": [
        "M109"
      ],
      "id": "RepRap.M109[0]",
      "parameters": [
        {
          "description": " Use fan for cooling (Buddy only)",
          "label": "C",
          "optional": true,
          "tag": "C",
          "values": []
        },
        {
          "description": " minimum target temperature, waits until heating",
          "label": "Snnn",
          "optional": true,
          "tag": "S",
          "values": []
        },
        {
          "description": " maximum target temperature, waits until cooling (Sprinter)",
          "label": "Rnnn",
          "optional": true,
          "tag": "R",
          "values": []
        },
        {
          "description": " accurate target temperature, waits until heating and cooling (Marlin and MK4duo)",
          "label": "Rnnn",
          "optional": true,
          "tag": "R",
          "values": []
        },
        {
          "description": " tool number (RepRapFirmware and Klipper), optional",
          "label": "Tn",
          "optional": true,
          "tag": "T",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M109: Set Extruder Temperature and Wait",
      "url": "https://reprap.org/wiki/G-code#M109:_Set_Extruder_Temperature_and_Wait"
    },
    {
      "brief": "Not needed. To mimic Marlin behaviour, use  M104 followed by  M116.",
      "codes": [
        "M109"
      ],
      "id": "RepRap.M109[1]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M109 in Teacup",
      "url": "https://reprap.org/wiki/G-code#M109_in_Teacup"
    },
    {
      "brief": "Set extruder heater temperature in degrees celsius and wait for this temperature to be achieved.",
      "codes": [
        "M109"
      ],
      "id": "RepRap.M109[2]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M109 in Marlin, MK4duo, Sprinter (ATmega port), RepRapFirmware, Prusa",
      "url": "https://reprap.org/wiki/G-code#M109_in_Marlin.2C_MK4duo.2C_Sprinter_.28ATmega_port.29.2C_RepRapFirmware.2C_Prusa"
    },
    {
      "brief": "Parameters:  S (optional), set target temperature value. If not specified, waits for the temperature set by  M104. R (optional), sets target temperature range maximum value.",
      "codes": [
        "M109"
      ],
      "id": "RepRap.M109[3]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M109 in Sprinter (4pi port)",
      "url": "https://reprap.org/wiki/G-code#M109_in_Sprinter_.284pi_port.29"
    },
    {
      "brief": "",
      "codes": [
        "M109"
      ],
      "id": "RepRap.M109[4]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M109 in MakerBot",
      "url": "https://reprap.org/wiki/G-code#M109_in_MakerBot"
    },
    {
      "brief": "According to the documentation, Klipper will wait for the specified temperature to settle, i.e. it will wait until it goes back down in case it overshoots. Klipper also supports the optional T parameter to specify which tool the command refers to (see above).",
      "codes": [
        "M109"
      ],
      "id": "RepRap.M109[5]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M109 in Klipper",
      "url": "https://reprap.org/wiki/G-code#M109_in_Klipper"
    }
  ],
  "M11": [
    {
      "brief": "",
      "codes": [
        "M11"
      ],
      "id": "RepRap.M11[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M11: Vacuum Off (CNC specific)",
      "url": "https://reprap.org/wiki/G-code#M11:_Vacuum_Off_.28CNC_specific.29"
    }
  ],
  "M110": [
    {
      "brief": "This command is used for host handshaking, error detection, and resend requests in host-driven print jobs when line numbers are used. See the G-code protocol described above.",
      "codes": [
        "M110"
      ],
      "id": "RepRap.M110[0]",
      "parameters": [
        {
          "description": " Line number",
          "label": "Nnnn",
          "optional": true,
          "tag": "N",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M110: Set Current Line Number",
      "url": "https://reprap.org/wiki/G-code#M110:_Set_Current_Line_Number"
    }
  ],
  "M111": [
    {
      "brief": "",
      "codes": [
        "M111"
      ],
      "id": "RepRap.M111[0]",
      "parameters": [
        {
          "description": " Debug module",
          "label": "Pnnn",
          "optional": true,
          "tag": "P",
          "values": []
        },
        {
          "description": " Debug on/off",
          "label": "Snnn",
          "optional": true,
          "tag": "S",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M111: Set Debug Level",
      "url": "https://reprap.org/wiki/G-code#M111:_Set_Debug_Level"
    },
    {
      "brief": "RepRapFirmware allows debugging to be set for each module. If the optional 'P' parameter is not specified, debugging will be enabled for all modules. For a list of modules, send M111 S1 P15.",
      "codes": [
        "M111"
      ],
      "id": "RepRap.M111[1]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M111 in RepRapFirmware",
      "url": "https://reprap.org/wiki/G-code#M111_in_RepRapFirmware"
    },
    {
      "brief": "Set the level of debugging information transmitted back to the host to level 6. The level is the OR of three bits:\n #define DEBUG_ECHO (1<<0)\n #define DEBUG_INFO (1<<1)\n #define DEBUG_ERRORS (1<<2)\n #define DEBUG_DRYRUN (1<<3) // repetier-firmware\n #define DEBUG_COMMUNICATION (1<<4) // repetier-firmware\nThus 6 means send information and errors, but don't echo commands. (This is the RepRap default.)\nFor firmware that supports ethernet and web interfaces M111 S9 will turn web debug information on without changing any other debug settings, and M111 S8 will turn it off. Web debugging usually means that HTTP requests will be echoed to the USB interface, as will the responses.",
      "codes": [
        "M111"
      ],
      "id": "RepRap.M111[2]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M111 in Repetier",
      "url": "https://reprap.org/wiki/G-code#M111_in_Repetier"
    }
  ],
  "M112": [
    {
      "brief": "",
      "codes": [
        "M112"
      ],
      "id": "Klipper.M112[0]",
      "parameters": [],
      "related": [],
      "source": "Klipper",
      "title": "Emergency stop",
      "url": "https://www.klipper3d.org/G-Codes.html#g-code-commands"
    },
    {
      "brief": "",
      "codes": [
        "M112"
      ],
      "id": "RepRap.M112[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M112: Full (Emergency) Stop",
      "url": "https://reprap.org/wiki/G-code#M112:_Full_.28Emergency.29_Stop"
    }
  ],
  "M113": [
    {
      "brief": "",
      "codes": [
        "M113"
      ],
      "id": "RepRap.M113[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M113: Set Extruder PWM",
      "url": "https://reprap.org/wiki/G-code#M113:_Set_Extruder_PWM"
    },
    {
      "brief": "During some lengthy processes, such as G29, Marlin may appear to the host to have \u201cgone away.\u201d The \u201chost keepalive\u201d feature will send messages to the host when Marlin is busy or waiting for user response so the host won\u2019t try to reconnect.",
      "codes": [
        "M113"
      ],
      "id": "RepRap.M113[1]",
      "parameters": [
        {
          "description": " keepalive interval to set",
          "label": "Snnn",
          "optional": true,
          "tag": "S",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M113: Host Keepalive",
      "url": "https://reprap.org/wiki/G-code#M113:_Host_Keepalive"
    }
  ],
  "M114": [
    {
      "brief": "",
      "codes": [
        "M114"
      ],
      "id": "Klipper.M114[0]",
      "parameters": [],
      "related": [],
      "source": "Klipper",
      "title": "Get current position",
      "url": "https://www.klipper3d.org/G-Codes.html#g-code-commands"
    },
    {
      "brief": "",
      "codes": [
        "M114"
      ],
      "id": "RepRap.M114[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M114: Get Current Position",
      "url": "https://reprap.org/wiki/G-code#M114:_Get_Current_Position"
    }
  ],
  "M115": [
    {
      "brief": "",
      "codes": [
        "M115"
      ],
      "id": "Klipper.M115[0]",
      "parameters": [],
      "related": [],
      "source": "Klipper",
      "title": "Get firmware version",
      "url": "https://www.klipper3d.org/G-Codes.html#g-code-commands"
    },
    {
      "brief": "",
      "codes": [
        "M115"
      ],
      "id": "RepRap.M115[0]",
      "parameters": [
        {
          "description": " (RepRapFirmware 3 only) Expansion board number (typically the CAN address) for which the firmware version is requested, default 0 (i.e. main board)",
          "label": "Bnnn",
          "optional": true,
          "tag": "B",
          "values": []
        },
        {
          "description": " Electronics type",
          "label": "Pnnn",
          "optional": true,
          "tag": "P",
          "values": []
        },
        {
          "description": " Report the Prusa version number",
          "label": "V",
          "optional": true,
          "tag": "V",
          "values": []
        },
        {
          "description": " Check the firmware version provided",
          "label": "Unnnnnn",
          "optional": true,
          "tag": "U",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M115: Get Firmware Version and Capabilities",
      "url": "https://reprap.org/wiki/G-code#M115:_Get_Firmware_Version_and_Capabilities"
    }
  ],
  "M116": [
    {
      "brief": "",
      "codes": [
        "M116"
      ],
      "id": "RepRap.M116[0]",
      "parameters": [
        {
          "description": " Tool number",
          "label": "Pnnn",
          "optional": true,
          "tag": "P",
          "values": []
        },
        {
          "description": " Heater number",
          "label": "Hnnn",
          "optional": true,
          "tag": "H",
          "values": []
        },
        {
          "description": " Chamber number",
          "label": "Cnnn",
          "optional": true,
          "tag": "C",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M116: Wait",
      "url": "https://reprap.org/wiki/G-code#M116:_Wait"
    }
  ],
  "M117": [
    {
      "brief": "",
      "codes": [
        "M117"
      ],
      "id": "Klipper.M117[0]",
      "parameters": [
        {
          "description": "",
          "label": "<message>",
          "optional": false,
          "tag": "message",
          "values": []
        }
      ],
      "related": [],
      "source": "Klipper",
      "title": "Display Message",
      "url": "https://www.klipper3d.org/G-Codes.html#display_status"
    },
    {
      "brief": "",
      "codes": [
        "M117"
      ],
      "id": "RepRap.M117[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M117: Get Zero Position",
      "url": "https://reprap.org/wiki/G-code#M117:_Get_Zero_Position"
    },
    {
      "brief": "",
      "codes": [
        "M117"
      ],
      "id": "RepRap.M117[1]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M117: Display Message",
      "url": "https://reprap.org/wiki/G-code#M117:_Display_Message"
    }
  ],
  "M118": [
    {
      "brief": "echo the message prepended with the configured default prefix (or echo: if no prefix is configured).",
      "codes": [
        "M118"
      ],
      "id": "Klipper.M118[0]",
      "parameters": [
        {
          "description": "",
          "label": "<message>",
          "optional": false,
          "tag": "message",
          "values": []
        }
      ],
      "related": [],
      "source": "Klipper",
      "title": "",
      "url": "https://www.klipper3d.org/G-Codes.html#respond"
    },
    {
      "brief": "Use this code to print a visible message to the host console, preceded by 'echo:'.",
      "codes": [
        "M118"
      ],
      "id": "RepRap.M118[0]",
      "parameters": [
        {
          "description": " (RepRapFirmware only) Message targets(s): 0 = generic [default], 1 = USB, 2 = LCD, 3 = HTTP, 4 = Telnet",
          "label": "Pn",
          "optional": true,
          "tag": "P",
          "values": []
        },
        {
          "description": " (RepRepFirmware only) Message to send",
          "label": "S\"msg\"",
          "optional": true,
          "tag": "S",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M118: Echo message on host",
      "url": "https://reprap.org/wiki/G-code#M118:_Echo_message_on_host"
    },
    {
      "brief": "",
      "codes": [
        "M118"
      ],
      "id": "RepRap.M118[1]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M118: Negotiate Features",
      "url": "https://reprap.org/wiki/G-code#M118:_Negotiate_Features"
    }
  ],
  "M119": [
    {
      "brief": "",
      "codes": [
        "M119"
      ],
      "id": "Klipper.M119[0]",
      "parameters": [],
      "related": [],
      "source": "Klipper",
      "title": "Get Endstop Status",
      "url": "https://www.klipper3d.org/G-Codes.html#query_endstops"
    },
    {
      "brief": "",
      "codes": [
        "M119"
      ],
      "id": "RepRap.M119[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M119: Get Endstop Status",
      "url": "https://reprap.org/wiki/G-code#M119:_Get_Endstop_Status"
    }
  ],
  "M120": [
    {
      "brief": "",
      "codes": [
        "M120"
      ],
      "id": "RepRap.M120[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M120: Push",
      "url": "https://reprap.org/wiki/G-code#M120:_Push"
    },
    {
      "brief": "",
      "codes": [
        "M120"
      ],
      "id": "RepRap.M120[1]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M120: Enable endstop detection",
      "url": "https://reprap.org/wiki/G-code#M120:_Enable_endstop_detection"
    }
  ],
  "M121": [
    {
      "brief": "",
      "codes": [
        "M121"
      ],
      "id": "RepRap.M121[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M121: Pop",
      "url": "https://reprap.org/wiki/G-code#M121:_Pop"
    },
    {
      "brief": "",
      "codes": [
        "M121"
      ],
      "id": "RepRap.M121[1]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M121: Disable endstop detection",
      "url": "https://reprap.org/wiki/G-code#M121:_Disable_endstop_detection"
    }
  ],
  "M122": [
    {
      "brief": "",
      "codes": [
        "M122"
      ],
      "id": "RepRap.M122[0]",
      "parameters": [
        {
          "description": " - LPC and STM32 Port Only Outputs the configuration of all the pins allocated by the firmware and board.txt",
          "label": "P200",
          "optional": true,
          "tag": "P",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M122: Diagnose (RepRapFirmware)",
      "url": "https://reprap.org/wiki/G-code#M122:_Diagnose_.28RepRapFirmware.29"
    },
    {
      "brief": "Disabled or Enabled Software Endstop\nM122 S<0/1>",
      "codes": [
        "M122"
      ],
      "id": "RepRap.M122[1]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M122: Set Software Endstop (MK4duo)",
      "url": "https://reprap.org/wiki/G-code#M122:_Set_Software_Endstop_.28MK4duo.29"
    },
    {
      "brief": "Get diagnostic info about L6470 or Trinamic stepper drivers having a UART or SPI interface.\nWith Trinamic drivers there are some extra parameters, and depending on the configuration either basic or detailed information will be reported. Use parameters X, Y, Z, etc. to limit the report only to the specified steppers, otherwise all steppers are reported. Pass I to re-initialize the drivers. Use parameter S to sample at regular intervals. The P parameter can be used to set the sample interval in milliseconds.",
      "codes": [
        "M122"
      ],
      "id": "RepRap.M122[2]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M122: Debug Stepper drivers (Marlin)",
      "url": "https://reprap.org/wiki/G-code#M122:_Debug_Stepper_drivers_.28Marlin.29"
    }
  ],
  "M123": [
    {
      "brief": "Sending a M123 causes the RepRap to transmit filament tachometer values from all extruders.\nSending a M123 is used in Prusa firmware to report fan speeds and fan pwm values.1\nSending a M123 is used in Marlin firmware to report only extruders fans speeds and pwm values.2",
      "codes": [
        "M123"
      ],
      "id": "RepRap.M123[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M123: Tachometer value (RepRap, Prusa & Marlin)",
      "url": "https://reprap.org/wiki/G-code#M123:_Tachometer_value_.28RepRap.2C_Prusa_.26_Marlin.29"
    },
    {
      "brief": "",
      "codes": [
        "M123"
      ],
      "id": "RepRap.M123[1]",
      "parameters": [
        {
          "description": " X Logic",
          "label": "Xn",
          "optional": true,
          "tag": "X",
          "values": []
        },
        {
          "description": " Y Logic",
          "label": "Yn",
          "optional": true,
          "tag": "Y",
          "values": []
        },
        {
          "description": " Z Logic",
          "label": "Zn",
          "optional": true,
          "tag": "Z",
          "values": []
        },
        {
          "description": " X2 Logic",
          "label": "In",
          "optional": true,
          "tag": "I",
          "values": []
        },
        {
          "description": " Y2 Logic",
          "label": "Jn",
          "optional": true,
          "tag": "J",
          "values": []
        },
        {
          "description": " Z2 Logic",
          "label": "Kn",
          "optional": true,
          "tag": "K",
          "values": []
        },
        {
          "description": " Probe Logic",
          "label": "Pn",
          "optional": true,
          "tag": "P",
          "values": []
        },
        {
          "description": " Door Logic",
          "label": "Dn",
          "optional": true,
          "tag": "D",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M123: Endstop Logic (MK4duo)",
      "url": "https://reprap.org/wiki/G-code#M123:_Endstop_Logic_.28MK4duo.29"
    }
  ],
  "M124": [
    {
      "brief": "Immediately stops all motors.",
      "codes": [
        "M124"
      ],
      "id": "RepRap.M124[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M124: Immediate motor stop",
      "url": "https://reprap.org/wiki/G-code#M124:_Immediate_motor_stop"
    },
    {
      "brief": "",
      "codes": [
        "M124"
      ],
      "id": "RepRap.M124[1]",
      "parameters": [
        {
          "description": " X     Pullup on/off",
          "label": "Xn",
          "optional": true,
          "tag": "X",
          "values": []
        },
        {
          "description": " Y     Pullup on/off",
          "label": "Yn",
          "optional": true,
          "tag": "Y",
          "values": []
        },
        {
          "description": " Z     Pullup on/off",
          "label": "Zn",
          "optional": true,
          "tag": "Z",
          "values": []
        },
        {
          "description": " X2    Pullup on/off",
          "label": "In",
          "optional": true,
          "tag": "I",
          "values": []
        },
        {
          "description": " Y2    Pullup on/off",
          "label": "Jn",
          "optional": true,
          "tag": "J",
          "values": []
        },
        {
          "description": " Z2    Pullup on/off",
          "label": "Kn",
          "optional": true,
          "tag": "K",
          "values": []
        },
        {
          "description": " Probe Pullup on/off",
          "label": "Pn",
          "optional": true,
          "tag": "P",
          "values": []
        },
        {
          "description": " Door  Pullup on/off",
          "label": "Dn",
          "optional": true,
          "tag": "D",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M124: Set Endstop Pullup",
      "url": "https://reprap.org/wiki/G-code#M124:_Set_Endstop_Pullup"
    }
  ],
  "M125": [
    {
      "brief": "Save the current nozzle position and move to the configured park position.",
      "codes": [
        "M125"
      ],
      "id": "RepRap.M125[0]",
      "parameters": [
        {
          "description": " Retract length",
          "label": "L",
          "optional": true,
          "tag": "L",
          "values": []
        },
        {
          "description": " Always show a prompt and await a response ",
          "label": "P",
          "optional": true,
          "tag": "P",
          "values": []
        },
        {
          "description": " X position to park",
          "label": "X",
          "optional": true,
          "tag": "X",
          "values": []
        },
        {
          "description": " Y position to park",
          "label": "Y",
          "optional": true,
          "tag": "Y",
          "values": []
        },
        {
          "description": " Z raise before park",
          "label": "Z",
          "optional": true,
          "tag": "Z",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M125: Park Head",
      "url": "https://reprap.org/wiki/G-code#M125:_Park_Head"
    },
    {
      "brief": "Without any parameters it will park the extruder to default or last set position.\nThe default pause position will be set during power up and a reset, the new pause positions aren't permanent.",
      "codes": [
        "M125"
      ],
      "id": "RepRap.M125[1]",
      "parameters": [
        {
          "description": " X position to park",
          "label": "X",
          "optional": true,
          "tag": "X",
          "values": []
        },
        {
          "description": " Y position to park",
          "label": "Y",
          "optional": true,
          "tag": "Y",
          "values": []
        },
        {
          "description": " Z raise before park",
          "label": "Z",
          "optional": true,
          "tag": "Z",
          "values": []
        },
        {
          "description": " Set values [S0 = set to default values | S1 = set values] without pausing",
          "label": "S",
          "optional": true,
          "tag": "S",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M125: Pause print",
      "url": "https://reprap.org/wiki/G-code#M125:_Pause_print"
    }
  ],
  "M126": [
    {
      "brief": "",
      "codes": [
        "M126"
      ],
      "id": "RepRap.M126[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M126: Open Valve",
      "url": "https://reprap.org/wiki/G-code#M126:_Open_Valve"
    },
    {
      "brief": "",
      "codes": [
        "M126"
      ],
      "id": "RepRap.M126[1]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M126 in MakerBot",
      "url": "https://reprap.org/wiki/G-code#M126_in_MakerBot"
    }
  ],
  "M127": [
    {
      "brief": "",
      "codes": [
        "M127"
      ],
      "id": "RepRap.M127[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M127: Close Valve",
      "url": "https://reprap.org/wiki/G-code#M127:_Close_Valve"
    },
    {
      "brief": "",
      "codes": [
        "M127"
      ],
      "id": "RepRap.M127[1]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M127 in MakerBot",
      "url": "https://reprap.org/wiki/G-code#M127_in_MakerBot"
    }
  ],
  "M128": [
    {
      "brief": "",
      "codes": [
        "M128"
      ],
      "id": "RepRap.M128[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M128: Extruder Pressure PWM",
      "url": "https://reprap.org/wiki/G-code#M128:_Extruder_Pressure_PWM"
    }
  ],
  "M129": [
    {
      "brief": "",
      "codes": [
        "M129"
      ],
      "id": "RepRap.M129[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M129: Extruder pressure off",
      "url": "https://reprap.org/wiki/G-code#M129:_Extruder_pressure_off"
    }
  ],
  "M13": [
    {
      "brief": "This one M-code does the work of both M03 and M08. It is not unusual for specific machine models to have such combined commands, which make for shorter, more quickly written programs.",
      "codes": [
        "M13"
      ],
      "id": "RepRap.M13[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M13: Spindle on (clockwise rotation) and coolant on (flood)",
      "url": "https://reprap.org/wiki/G-code#M13:_Spindle_on_.28clockwise_rotation.29_and_coolant_on_.28flood.29"
    }
  ],
  "M130": [
    {
      "brief": "",
      "codes": [
        "M130"
      ],
      "id": "RepRap.M130[0]",
      "parameters": [
        {
          "description": " heater number",
          "label": "Pnnn",
          "optional": true,
          "tag": "P",
          "values": []
        },
        {
          "description": " proportional (Kp)",
          "label": "Snnn",
          "optional": true,
          "tag": "S",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M130: Set PID P value",
      "url": "https://reprap.org/wiki/G-code#M130:_Set_PID_P_value"
    }
  ],
  "M131": [
    {
      "brief": "",
      "codes": [
        "M131"
      ],
      "id": "RepRap.M131[0]",
      "parameters": [
        {
          "description": " heater number",
          "label": "Pnnn",
          "optional": true,
          "tag": "P",
          "values": []
        },
        {
          "description": " integral (Ki)",
          "label": "Snnn",
          "optional": true,
          "tag": "S",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M131: Set PID I value",
      "url": "https://reprap.org/wiki/G-code#M131:_Set_PID_I_value"
    }
  ],
  "M132": [
    {
      "brief": "",
      "codes": [
        "M132"
      ],
      "id": "RepRap.M132[0]",
      "parameters": [
        {
          "description": " heater number",
          "label": "Pnnn",
          "optional": true,
          "tag": "P",
          "values": []
        },
        {
          "description": " derivative (Kd)",
          "label": "Snnn",
          "optional": true,
          "tag": "S",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M132: Set PID D value",
      "url": "https://reprap.org/wiki/G-code#M132:_Set_PID_D_value"
    },
    {
      "brief": "",
      "codes": [
        "M132"
      ],
      "id": "RepRap.M132[1]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M132 in MakerBot",
      "url": "https://reprap.org/wiki/G-code#M132_in_MakerBot"
    }
  ],
  "M133": [
    {
      "brief": "",
      "codes": [
        "M133"
      ],
      "id": "RepRap.M133[0]",
      "parameters": [
        {
          "description": " heater number",
          "label": "Pnnn",
          "optional": true,
          "tag": "P",
          "values": []
        },
        {
          "description": " integral limit (Ki)",
          "label": "Snnn",
          "optional": true,
          "tag": "S",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M133: Set PID I limit value",
      "url": "https://reprap.org/wiki/G-code#M133:_Set_PID_I_limit_value"
    },
    {
      "brief": "Wait for the toolhead to reach its target temperature.",
      "codes": [
        "M133"
      ],
      "id": "RepRap.M133[1]",
      "parameters": [
        {
          "description": " : Extruder to wait for",
          "label": "Tnn",
          "optional": true,
          "tag": "T",
          "values": []
        },
        {
          "description": " : Time limit, in seconds",
          "label": "Pnn",
          "optional": true,
          "tag": "P",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M133 in MakerBot",
      "url": "https://reprap.org/wiki/G-code#M133_in_MakerBot"
    }
  ],
  "M134": [
    {
      "brief": "",
      "codes": [
        "M134"
      ],
      "id": "RepRap.M134[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M134: Write PID values to EEPROM",
      "url": "https://reprap.org/wiki/G-code#M134:_Write_PID_values_to_EEPROM"
    },
    {
      "brief": "",
      "codes": [
        "M134"
      ],
      "id": "RepRap.M134[1]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M134 in MakerBot",
      "url": "https://reprap.org/wiki/G-code#M134_in_MakerBot"
    }
  ],
  "M135": [
    {
      "brief": "",
      "codes": [
        "M135"
      ],
      "id": "RepRap.M135[0]",
      "parameters": [
        {
          "description": " Heat sample time in seconds",
          "label": "Snnn",
          "optional": true,
          "tag": "S",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M135: Set PID sample interval",
      "url": "https://reprap.org/wiki/G-code#M135:_Set_PID_sample_interval"
    },
    {
      "brief": "",
      "codes": [
        "M135"
      ],
      "id": "RepRap.M135[1]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M135 in MakerBot",
      "url": "https://reprap.org/wiki/G-code#M135_in_MakerBot"
    }
  ],
  "M136": [
    {
      "brief": "",
      "codes": [
        "M136"
      ],
      "id": "RepRap.M136[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M136: Print PID settings to host",
      "url": "https://reprap.org/wiki/G-code#M136:_Print_PID_settings_to_host"
    }
  ],
  "M140": [
    {
      "brief": "",
      "codes": [
        "M140"
      ],
      "id": "Klipper.M140[0]",
      "parameters": [
        {
          "description": "",
          "label": "[S<temperature>]",
          "optional": true,
          "tag": "S",
          "values": []
        }
      ],
      "related": [],
      "source": "Klipper",
      "title": "Set bed temperature",
      "url": "https://www.klipper3d.org/G-Codes.html#g-code-commands"
    },
    {
      "brief": "",
      "codes": [
        "M140"
      ],
      "id": "RepRap.M140[0]",
      "parameters": [
        {
          "description": " Bed heater slot index",
          "label": "Pnnn",
          "optional": true,
          "tag": "P",
          "values": []
        },
        {
          "description": " Heater number(s)",
          "label": "Hn[:n:...]",
          "optional": true,
          "tag": "H",
          "values": []
        },
        {
          "description": " Tool number",
          "label": "Tnnn",
          "optional": true,
          "tag": "T",
          "values": []
        },
        {
          "description": " Active/Target temperature",
          "label": "Snnn",
          "optional": true,
          "tag": "S",
          "values": []
        },
        {
          "description": " Standby temperature ",
          "label": "Rnnn",
          "optional": true,
          "tag": "R",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M140: Set Bed Temperature (Fast)",
      "url": "https://reprap.org/wiki/G-code#M140:_Set_Bed_Temperature_.28Fast.29"
    }
  ],
  "M141": [
    {
      "brief": "",
      "codes": [
        "M141"
      ],
      "id": "RepRap.M141[0]",
      "parameters": [
        {
          "description": " Chamber index",
          "label": "Pnnn",
          "optional": true,
          "tag": "P",
          "values": []
        },
        {
          "description": " Heater number",
          "label": "Hnnn",
          "optional": true,
          "tag": "H",
          "values": []
        },
        {
          "description": " Tool number",
          "label": "Tnnn",
          "optional": true,
          "tag": "T",
          "values": []
        },
        {
          "description": " Active/Target temperature",
          "label": "Snnn",
          "optional": true,
          "tag": "S",
          "values": []
        },
        {
          "description": " Standby temperature ",
          "label": "Rnnn",
          "optional": true,
          "tag": "R",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M141: Set Chamber Temperature (Fast)",
      "url": "https://reprap.org/wiki/G-code#M141:_Set_Chamber_Temperature_.28Fast.29"
    }
  ],
  "M142": [
    {
      "brief": "",
      "codes": [
        "M142"
      ],
      "id": "RepRap.M142[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M142: Holding Pressure",
      "url": "https://reprap.org/wiki/G-code#M142:_Holding_Pressure"
    },
    {
      "brief": "",
      "codes": [
        "M142"
      ],
      "id": "RepRap.M142[1]",
      "parameters": [
        {
          "description": " Tool number",
          "label": "Tnnn",
          "optional": true,
          "tag": "T",
          "values": []
        },
        {
          "description": " Active/Target temperature",
          "label": "Snnn",
          "optional": true,
          "tag": "S",
          "values": []
        },
        {
          "description": " Standby temperature",
          "label": "Rnnn",
          "optional": true,
          "tag": "R",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M142: Set Cooler Temperature (Fast)",
      "url": "https://reprap.org/wiki/G-code#M142:_Set_Cooler_Temperature_.28Fast.29"
    }
  ],
  "M143": [
    {
      "brief": "",
      "codes": [
        "M143"
      ],
      "id": "RepRap.M143[0]",
      "parameters": [
        {
          "description": " Target temperature",
          "label": "Snnn",
          "optional": true,
          "tag": "S",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M143: Set Laser Cooler Temperature (Fast)",
      "url": "https://reprap.org/wiki/G-code#M143:_Set_Laser_Cooler_Temperature_.28Fast.29"
    },
    {
      "brief": "",
      "codes": [
        "M143"
      ],
      "id": "RepRap.M143[1]",
      "parameters": [
        {
          "description": " Heater number (RepRapFirmware 1.17 and later, default 1 which is normally the first hot end)",
          "label": "H",
          "optional": true,
          "tag": "H",
          "values": []
        },
        {
          "description": " Maximum temperature",
          "label": "S",
          "optional": true,
          "tag": "S",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M143: Maximum heater temperature",
      "url": "https://reprap.org/wiki/G-code#M143:_Maximum_heater_temperature"
    }
  ],
  "M144": [
    {
      "brief": "",
      "codes": [
        "M144"
      ],
      "id": "RepRap.M144[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M144: Bed Standby",
      "url": "https://reprap.org/wiki/G-code#M144:_Bed_Standby"
    }
  ],
  "M146": [
    {
      "brief": "",
      "codes": [
        "M146"
      ],
      "id": "RepRap.M146[0]",
      "parameters": [
        {
          "description": " Relative humidity in percent",
          "label": "Rnnn",
          "optional": true,
          "tag": "R",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M146: Set Chamber Humidity",
      "url": "https://reprap.org/wiki/G-code#M146:_Set_Chamber_Humidity"
    }
  ],
  "M147": [
    {
      "brief": "",
      "codes": [
        "M147"
      ],
      "id": "RepRap.M147[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M147: Set Filtration Required for Current Print",
      "url": "https://reprap.org/wiki/G-code#M147:_Set_Filtration_Required_for_Current_Print"
    }
  ],
  "M148": [
    {
      "brief": "",
      "codes": [
        "M148"
      ],
      "id": "RepRap.M148[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M148: Disable Filtration for Current Print",
      "url": "https://reprap.org/wiki/G-code#M148:_Disable_Filtration_for_Current_Print"
    }
  ],
  "M149": [
    {
      "brief": "",
      "codes": [
        "M149"
      ],
      "id": "RepRap.M149[0]",
      "parameters": [
        {
          "description": " Flag to treat temperature as degrees Celsius",
          "label": "C",
          "optional": true,
          "tag": "C",
          "values": []
        },
        {
          "description": " Flag to treat temperature as Kelvin",
          "label": "K",
          "optional": true,
          "tag": "K",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M149: Set temperature units",
      "url": "https://reprap.org/wiki/G-code#M149:_Set_temperature_units"
    }
  ],
  "M150": [
    {
      "brief": "",
      "codes": [
        "M150"
      ],
      "id": "RepRap.M150[0]",
      "parameters": [
        {
          "description": " Red component",
          "label": "Rnnn",
          "optional": true,
          "tag": "R",
          "values": []
        },
        {
          "description": " Green component",
          "label": "Unnn",
          "optional": true,
          "tag": "U",
          "values": []
        },
        {
          "description": " Blue component",
          "label": "Bnnn",
          "optional": true,
          "tag": "B",
          "values": []
        },
        {
          "description": " White component (Marlin)",
          "label": "Wnnn",
          "optional": true,
          "tag": "W",
          "values": []
        },
        {
          "description": " Brightness (0-255) (Marlin, also RepRapFirmware 2.03 and later)",
          "label": "Pnnn",
          "optional": true,
          "tag": "P",
          "values": []
        },
        {
          "description": " Set full brightness (Marlin)",
          "label": "P",
          "optional": true,
          "tag": "P",
          "values": []
        },
        {
          "description": " (RepRapFirmware) Number of individual LEDs to set to these colours",
          "label": "Snnn",
          "optional": true,
          "tag": "S",
          "values": []
        },
        {
          "description": " (RepRapFirmware) Following command action. F0 (default) means this is the last command for the LED strip, so the next M150 command starts at the beginning of the strip. F1 means further M150 commands for the remainder of the strip follow this one.",
          "label": "Fn",
          "optional": true,
          "tag": "F",
          "values": []
        },
        {
          "description": " (RepRapFirmware) LED type: X0 (default) = DotStar, X1 = NeoPixel. This parameter is remembered from one call to the next, so it only needs to be given once.",
          "label": "Xn",
          "optional": true,
          "tag": "X",
          "values": []
        },
        {
          "description": " (RepRapFirmware) Brightness, 0-31 (alternative to P 0-255)",
          "label": "Ynn",
          "optional": true,
          "tag": "Y",
          "values": []
        },
        {
          "description": " (RepRapFirmware) Use specified SPI frequency (in Hz) instead of default frequency. This parameter is only processed if X parameter also present. When using NeoPixels, only frequencies between about 2.5MHz and 4MHz will work.",
          "label": "Qnnn",
          "optional": true,
          "tag": "Q",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M150: Set LED color",
      "url": "https://reprap.org/wiki/G-code#M150:_Set_LED_color"
    }
  ],
  "M154": [
    {
      "brief": "Hosts normally monitor printer position by sending M114 every couple of seconds. This adds more serial traffic and fails if the command queue is full. M154 reduces traffic by setting the firmware to report the 'projected' position at regular intervals. This behavior is disabled by default for best compatibility with existing hosts. If the firmware supports M154 the output of M115 will report the AUTOREPORT_POS capability.",
      "codes": [
        "M154"
      ],
      "id": "RepRap.M154[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M154: Auto Report Position",
      "url": "https://reprap.org/wiki/G-code#M154:_Auto_Report_Position"
    }
  ],
  "M155": [
    {
      "brief": "",
      "codes": [
        "M155"
      ],
      "id": "RepRap.M155[0]",
      "parameters": [
        {
          "description": " enable sending temperatures = 1, disable = 0",
          "label": "Snnn",
          "optional": true,
          "tag": "S",
          "values": []
        },
        {
          "description": " Interval in seconds between auto-reports. S0 to disable. (Marlin) Prusa has a Maximum: 255",
          "label": "Snnn",
          "optional": true,
          "tag": "S",
          "values": []
        },
        {
          "description": " Activate auto-report function (bit mask). Default is temperature.",
          "label": "Cnn",
          "optional": true,
          "tag": "C",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M155: Automatically send temperatures",
      "url": "https://reprap.org/wiki/G-code#M155:_Automatically_send_temperatures"
    }
  ],
  "M16": [
    {
      "brief": "Do a case-sensitive comparison between the string argument and the configured MACHINE_NAME. If the machine name doesn't match, halt the printer so that a reset is required. This safety feature is meant to prevent G-code sliced for a specific machine from being used on any other machine. In Marlin this feature is enabled with EXPECTED_PRINTER_CHECK.",
      "codes": [
        "M16"
      ],
      "id": "RepRap.M16[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M16: Expected Printer Check",
      "url": "https://reprap.org/wiki/G-code#M16:_Expected_Printer_Check"
    }
  ],
  "M160": [
    {
      "brief": "",
      "codes": [
        "M160"
      ],
      "id": "RepRap.M160[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M160: Number of mixed materials",
      "url": "https://reprap.org/wiki/G-code#M160:_Number_of_mixed_materials"
    }
  ],
  "M163": [
    {
      "brief": "",
      "codes": [
        "M163"
      ],
      "id": "RepRap.M163[0]",
      "parameters": [
        {
          "description": " extruder number",
          "label": "Snnn",
          "optional": true,
          "tag": "S",
          "values": []
        },
        {
          "description": " weight",
          "label": "Pnnn",
          "optional": true,
          "tag": "P",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M163: Set weight of mixed material",
      "url": "https://reprap.org/wiki/G-code#M163:_Set_weight_of_mixed_material"
    }
  ],
  "M164": [
    {
      "brief": "",
      "codes": [
        "M164"
      ],
      "id": "RepRap.M164[0]",
      "parameters": [
        {
          "description": " virtual extruder number",
          "label": "Snnn",
          "optional": true,
          "tag": "S",
          "values": []
        },
        {
          "description": " store to eeprom (P0 = no, P1 = yes)",
          "label": "Pnnn",
          "optional": true,
          "tag": "P",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M164: Store weights",
      "url": "https://reprap.org/wiki/G-code#M164:_Store_weights"
    }
  ],
  "M165": [
    {
      "brief": "",
      "codes": [
        "M165"
      ],
      "id": "RepRap.M165[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M165: Set multiple mix weights",
      "url": "https://reprap.org/wiki/G-code#M165:_Set_multiple_mix_weights"
    }
  ],
  "M17": [
    {
      "brief": "",
      "codes": [
        "M17"
      ],
      "id": "RepRap.M17[0]",
      "parameters": [
        {
          "description": " X axis",
          "label": "X",
          "optional": true,
          "tag": "X",
          "values": []
        },
        {
          "description": " Y axis",
          "label": "Y",
          "optional": true,
          "tag": "Y",
          "values": []
        },
        {
          "description": " Z axis",
          "label": "Z",
          "optional": true,
          "tag": "Z",
          "values": []
        },
        {
          "description": " All extruders",
          "label": "E",
          "optional": true,
          "tag": "E",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M17: Enable/Power all stepper motors",
      "url": "https://reprap.org/wiki/G-code#M17:_Enable.2FPower_all_stepper_motors"
    }
  ],
  "M18": [
    {
      "brief": "",
      "codes": [
        "M18"
      ],
      "id": "Klipper.M18[0]",
      "parameters": [],
      "related": [],
      "source": "Klipper",
      "title": "Turn off motors",
      "url": "https://www.klipper3d.org/G-Codes.html#g-code-commands"
    },
    {
      "brief": "",
      "codes": [
        "M18"
      ],
      "id": "RepRap.M18[0]",
      "parameters": [
        {
          "description": " X axis",
          "label": "X",
          "optional": true,
          "tag": "X",
          "values": []
        },
        {
          "description": " Y axis",
          "label": "Y",
          "optional": true,
          "tag": "Y",
          "values": []
        },
        {
          "description": " Z axis",
          "label": "Z",
          "optional": true,
          "tag": "Z",
          "values": []
        },
        {
          "description": " Extruder drive(s)",
          "label": "E",
          "optional": true,
          "tag": "E",
          "values": []
        },
        {
          "description": " Seconds",
          "label": "S",
          "optional": true,
          "tag": "S",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M18: Disable all stepper motors",
      "url": "https://reprap.org/wiki/G-code#M18:_Disable_all_stepper_motors"
    }
  ],
  "M190": [
    {
      "brief": "",
      "codes": [
        "M190"
      ],
      "id": "Klipper.M190[0]",
      "parameters": [
        {
          "description": "",
          "label": "S<temperature>",
          "optional": false,
          "tag": "S",
          "values": []
        }
      ],
      "related": [],
      "source": "Klipper",
      "title": "Set bed temperature and wait",
      "url": "https://www.klipper3d.org/G-Codes.html#g-code-commands"
    },
    {
      "brief": "",
      "codes": [
        "M190"
      ],
      "id": "RepRap.M190[0]",
      "parameters": [
        {
          "description": " minimum target temperature, waits until heating",
          "label": "Snnn",
          "optional": true,
          "tag": "S",
          "values": []
        },
        {
          "description": " accurate target temperature, waits until heating and cooling (Marlin and Prusa)",
          "label": "Rnnn",
          "optional": true,
          "tag": "R",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M190: Wait for bed temperature to reach target temp",
      "url": "https://reprap.org/wiki/G-code#M190:_Wait_for_bed_temperature_to_reach_target_temp"
    }
  ],
  "M191": [
    {
      "brief": "",
      "codes": [
        "M191"
      ],
      "id": "RepRap.M191[0]",
      "parameters": [
        {
          "description": " minimum target temperature, waits until heating",
          "label": "Snnn",
          "optional": true,
          "tag": "S",
          "values": []
        },
        {
          "description": " accurate target temperature, waits until heating and cooling (Marlin)",
          "label": "Rnnn",
          "optional": true,
          "tag": "R",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M191: Wait for chamber temperature to reach target temp",
      "url": "https://reprap.org/wiki/G-code#M191:_Wait_for_chamber_temperature_to_reach_target_temp"
    }
  ],
  "M192": [
    {
      "brief": "Use M192 to dwell until the probe is at or above a given temperature.",
      "codes": [
        "M192"
      ],
      "id": "RepRap.M192[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M192: Wait for Probe Temperature",
      "url": "https://reprap.org/wiki/G-code#M192:_Wait_for_Probe_Temperature"
    }
  ],
  "M193": [
    {
      "brief": "",
      "codes": [
        "M193"
      ],
      "id": "RepRap.M193[0]",
      "parameters": [
        {
          "description": " Target temperature",
          "label": "Snnn",
          "optional": true,
          "tag": "S",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M193: Set Laser Cooler Temperature",
      "url": "https://reprap.org/wiki/G-code#M193:_Set_Laser_Cooler_Temperature"
    }
  ],
  "M2": [
    {
      "brief": "",
      "codes": [
        "M2"
      ],
      "id": "RepRap.M2[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M2: Program End",
      "url": "https://reprap.org/wiki/G-code#M2:_Program_End"
    }
  ],
  "M20": [
    {
      "brief": "",
      "codes": [
        "M20"
      ],
      "id": "Klipper.M20[0]",
      "parameters": [],
      "related": [],
      "source": "Klipper",
      "title": "List SD card",
      "url": "https://www.klipper3d.org/G-Codes.html#virtual_sdcard"
    },
    {
      "brief": "",
      "codes": [
        "M20"
      ],
      "id": "RepRap.M20[0]",
      "parameters": [
        {
          "description": " Output style",
          "label": "Snnn",
          "optional": true,
          "tag": "S",
          "values": []
        },
        {
          "description": " File number to start at",
          "label": "Rnnn",
          "optional": true,
          "tag": "R",
          "values": []
        },
        {
          "description": " Maximum number of files to return",
          "label": "Cnnn",
          "optional": true,
          "tag": "C",
          "values": []
        },
        {
          "description": " Directory to list",
          "label": "P\"ddd\"",
          "optional": true,
          "tag": "P",
          "values": []
        },
        {
          "description": " Reports long filenames instead of just short filenames. Requires host software parsing (Cap:EXTENDED_M20).",
          "label": "L",
          "optional": true,
          "tag": "L",
          "values": []
        },
        {
          "description": " Report timestamps as well. The value is one uint32_t encoded as hex. Requires host software parsing (Cap:EXTENDED_M20).",
          "label": "T",
          "optional": true,
          "tag": "T",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M20: List SD card",
      "url": "https://reprap.org/wiki/G-code#M20:_List_SD_card"
    }
  ],
  "M200": [
    {
      "brief": "Volumetric Extrusion is a firmware mode (and an option you can set in some slicers) wherein all extrusion amounts are specified as a volume \u2014using cubic millimeters or inches (i.e., mm3 or in3)\u2014 instead of a linear distance. This makes it possible to use the same G-code with any filament diameter.\nM200 tells the firmware what the filament diameter is, and (if non-zero) to enable Volumetric Extrusion.\nSend M200 without parameters to get the current Volumetric Extrusion state and filament diameters.\nNote that slicer-commanded retraction amounts must also be specified in mm3 since the E axis is interpreted as a volume. However, when using Firmware Retraction (G10 / G11) the retractions specified by M207 are still set in linear units.",
      "codes": [
        "M200"
      ],
      "id": "RepRap.M200[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M200: Set filament diameter",
      "url": "https://reprap.org/wiki/G-code#M200:_Set_filament_diameter"
    }
  ],
  "M201": [
    {
      "brief": "",
      "codes": [
        "M201"
      ],
      "id": "RepRap.M201[0]",
      "parameters": [
        {
          "description": " Acceleration for X axis in units/s",
          "label": "Xnnn",
          "optional": true,
          "tag": "X",
          "values": []
        },
        {
          "description": " Acceleration for Y axis in units/s",
          "label": "Ynnn",
          "optional": true,
          "tag": "Y",
          "values": []
        },
        {
          "description": " Acceleration for Z axis in units/s",
          "label": "Znnn",
          "optional": true,
          "tag": "Z",
          "values": []
        },
        {
          "description": " Acceleration for the active or specified extruder in units/s",
          "label": "Ennn",
          "optional": true,
          "tag": "E",
          "values": []
        },
        {
          "description": " Acceleration time in seconds for third-order motion control (RepRapFirmware 3.7 and later, Duet 3 MB6HC only, default 0)",
          "label": "Tn.nn",
          "optional": true,
          "tag": "T",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M201: Set max acceleration",
      "url": "https://reprap.org/wiki/G-code#M201:_Set_max_acceleration"
    }
  ],
  "M201.1": [
    {
      "brief": "",
      "codes": [
        "M201.1"
      ],
      "id": "RepRap.M201.1[0]",
      "parameters": [
        {
          "description": " Acceleration for X axis in units/s",
          "label": "Xnnn",
          "optional": true,
          "tag": "X",
          "values": []
        },
        {
          "description": " Acceleration for Y axis in units/s",
          "label": "Ynnn",
          "optional": true,
          "tag": "Y",
          "values": []
        },
        {
          "description": " Acceleration for Z axis in units/s",
          "label": "Znnn",
          "optional": true,
          "tag": "Z",
          "values": []
        },
        {
          "description": " Acceleration for the extruders in units/s",
          "label": "Ennn:nnn...",
          "optional": true,
          "tag": "E",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M201.1: Set reduced acceleration for special move types",
      "url": "https://reprap.org/wiki/G-code#M201.1:_Set_reduced_acceleration_for_special_move_types"
    }
  ],
  "M202": [
    {
      "brief": "Set max travel acceleration in units/s^2 for travel moves (M202 X1000 Y1000). Unused in Marlin!!",
      "codes": [
        "M202"
      ],
      "id": "RepRap.M202[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M202: Set max travel acceleration",
      "url": "https://reprap.org/wiki/G-code#M202:_Set_max_travel_acceleration"
    }
  ],
  "M203": [
    {
      "brief": "",
      "codes": [
        "M203"
      ],
      "id": "RepRap.M203[0]",
      "parameters": [
        {
          "description": " Maximum feedrate for X axis",
          "label": "Xnnn",
          "optional": true,
          "tag": "X",
          "values": []
        },
        {
          "description": " Maximum feedrate for Y axis",
          "label": "Ynnn",
          "optional": true,
          "tag": "Y",
          "values": []
        },
        {
          "description": " Maximum feedrate for Z axis",
          "label": "Znnn",
          "optional": true,
          "tag": "Z",
          "values": []
        },
        {
          "description": " Maximum feedrate for extruder drives",
          "label": "Ennn",
          "optional": true,
          "tag": "E",
          "values": []
        },
        {
          "description": " (RepRapFirmware) Minimum feed rate (optional) ",
          "label": "Innn",
          "optional": true,
          "tag": "I",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M203: Set maximum feedrate",
      "url": "https://reprap.org/wiki/G-code#M203:_Set_maximum_feedrate"
    }
  ],
  "M203 (Repetier)": [
    {
      "brief": "Set temperature monitor to Sx. Repetier Firmware only.",
      "codes": [
        "M203 (Repetier)"
      ],
      "id": "RepRap.M203 (Repetier)[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M203 (Repetier): Set temperature monitor",
      "url": "https://reprap.org/wiki/G-code#M203_.28Repetier.29:_Set_temperature_monitor"
    }
  ],
  "M204": [
    {
      "brief": "",
      "codes": [
        "M204"
      ],
      "id": "Klipper.M204[0]",
      "parameters": [
        {
          "description": "",
          "label": "S<value>",
          "optional": false,
          "tag": "S",
          "values": []
        }
      ],
      "related": [],
      "source": "Klipper",
      "title": "Set acceleration",
      "url": "https://www.klipper3d.org/G-Codes.html#g-code-commands"
    },
    {
      "brief": "",
      "codes": [
        "M204"
      ],
      "id": "Klipper.M204[1]",
      "parameters": [
        {
          "description": "",
          "label": "P<value>",
          "optional": false,
          "tag": "P",
          "values": []
        },
        {
          "description": "",
          "label": "T<value>",
          "optional": false,
          "tag": "T",
          "values": []
        }
      ],
      "related": [],
      "source": "Klipper",
      "title": "Set acceleration",
      "url": "https://www.klipper3d.org/G-Codes.html#g-code-commands"
    },
    {
      "brief": "",
      "codes": [
        "M204"
      ],
      "id": "RepRap.M204[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M204: Set default acceleration",
      "url": "https://reprap.org/wiki/G-code#M204:_Set_default_acceleration"
    },
    {
      "brief": "",
      "codes": [
        "M204"
      ],
      "id": "RepRap.M204[1]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M204: Set PID values",
      "url": "https://reprap.org/wiki/G-code#M204:_Set_PID_values"
    }
  ],
  "M205": [
    {
      "brief": "",
      "codes": [
        "M205"
      ],
      "id": "RepRap.M205[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M205: Advanced settings",
      "url": "https://reprap.org/wiki/G-code#M205:_Advanced_settings"
    },
    {
      "brief": "Output EEPROM settings. Repetier Firmware only.",
      "codes": [
        "M205"
      ],
      "id": "RepRap.M205[1]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M205: EEPROM Report",
      "url": "https://reprap.org/wiki/G-code#M205:_EEPROM_Report"
    }
  ],
  "M206": [
    {
      "brief": "",
      "codes": [
        "M206"
      ],
      "id": "RepRap.M206[0]",
      "parameters": [
        {
          "description": " X axis offset",
          "label": "Xnnn",
          "optional": true,
          "tag": "X",
          "values": []
        },
        {
          "description": " Y axis offset",
          "label": "Ynnn",
          "optional": true,
          "tag": "Y",
          "values": []
        },
        {
          "description": " Z axis offset",
          "label": "Znnn",
          "optional": true,
          "tag": "Z",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M206: Offset axes",
      "url": "https://reprap.org/wiki/G-code#M206:_Offset_axes"
    },
    {
      "brief": "Set a Repetier Firmware EEPROM value.",
      "codes": [
        "M206"
      ],
      "id": "RepRap.M206[1]",
      "parameters": [
        {
          "description": " Value type",
          "label": "T[type]",
          "optional": true,
          "tag": "T",
          "values": []
        },
        {
          "description": " Value position",
          "label": "P[pos]",
          "optional": true,
          "tag": "P",
          "values": []
        },
        {
          "description": " An integer value",
          "label": "[S(long)]",
          "optional": true,
          "tag": "[",
          "values": []
        },
        {
          "description": " A float value",
          "label": "[X(float)]",
          "optional": true,
          "tag": "[",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M206: Set EEPROM value",
      "url": "https://reprap.org/wiki/G-code#M206:_Set_EEPROM_value"
    }
  ],
  "M207": [
    {
      "brief": "",
      "codes": [
        "M207"
      ],
      "id": "RepRap.M207[0]",
      "parameters": [
        {
          "description": " positive length to retract, in mm",
          "label": "Snnn",
          "optional": true,
          "tag": "S",
          "values": []
        },
        {
          "description": " positive or negative additional length to un-retract, in mm (RepRapFirmware only)",
          "label": "Rnnn",
          "optional": true,
          "tag": "R",
          "values": []
        },
        {
          "description": " retraction feedrate, in mm/min",
          "label": "Fnnn",
          "optional": true,
          "tag": "F",
          "values": []
        },
        {
          "description": " feedrate for un-retraction if different from retraction, mm/min (RepRapFirmware 1.16 and later only)",
          "label": "Tnnn",
          "optional": true,
          "tag": "T",
          "values": []
        },
        {
          "description": " additional zlift/hop",
          "label": "Znnn",
          "optional": true,
          "tag": "Z",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M207: Set retract length",
      "url": "https://reprap.org/wiki/G-code#M207:_Set_retract_length"
    },
    {
      "brief": "",
      "codes": [
        "M207"
      ],
      "id": "RepRap.M207[1]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M207 Calibrate Z axis with Z max endstop",
      "url": "https://reprap.org/wiki/G-code#M207_Calibrate_Z_axis_with_Z_max_endstop"
    }
  ],
  "M207 (Repetier)": [
    {
      "brief": "Repetier Firmware only. Change the maximum instantaneous speed change (\"jerk\") values, but don't store the change in EEPROM.\nSince Repetier 0.91 December 2013  (if not earlier)",
      "codes": [
        "M207 (Repetier)"
      ],
      "id": "RepRap.M207 (Repetier)[0]",
      "parameters": [
        {
          "description": " Temporarily set XY jerk in mm/s",
          "label": "Xnnn",
          "optional": true,
          "tag": "X",
          "values": []
        },
        {
          "description": " Temporarily set Z jerk in mm/s",
          "label": "Znnn",
          "optional": true,
          "tag": "Z",
          "values": []
        },
        {
          "description": " Temporarily set Extruder jerk in mm/s",
          "label": "Ennn",
          "optional": true,
          "tag": "E",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M207 (Repetier): Set jerk without saving to EEPROM",
      "url": "https://reprap.org/wiki/G-code#M207_.28Repetier.29:_Set_jerk_without_saving_to_EEPROM"
    }
  ],
  "M208": [
    {
      "brief": "",
      "codes": [
        "M208"
      ],
      "id": "RepRap.M208[0]",
      "parameters": [
        {
          "description": " positive length surplus to the M207 Snnn, in mm",
          "label": "Snnn",
          "optional": true,
          "tag": "S",
          "values": []
        },
        {
          "description": " feedrate, in mm/sec",
          "label": "Fnnn",
          "optional": true,
          "tag": "F",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M208: Set unretract length",
      "url": "https://reprap.org/wiki/G-code#M208:_Set_unretract_length"
    }
  ],
  "M208 (RepRapFirmware)": [
    {
      "brief": "",
      "codes": [
        "M208 (RepRapFirmware)"
      ],
      "id": "RepRap.M208 (RepRapFirmware)[0]",
      "parameters": [
        {
          "description": " 0 = set axis maximum (default), 1 = set axis minimum",
          "label": "Snnn",
          "optional": true,
          "tag": "S",
          "values": []
        },
        {
          "description": " X axis limit",
          "label": "Xnnn",
          "optional": true,
          "tag": "X",
          "values": []
        },
        {
          "description": " Y axis limit",
          "label": "Ynnn",
          "optional": true,
          "tag": "Y",
          "values": []
        },
        {
          "description": " Z axis limit",
          "label": "Znnn",
          "optional": true,
          "tag": "Z",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M208 (RepRapFirmware): Set axis max travel",
      "url": "https://reprap.org/wiki/G-code#M208_.28RepRapFirmware.29:_Set_axis_max_travel"
    }
  ],
  "M209": [
    {
      "brief": "With automatic retract detection, G-code generated by slicers without G10/G11 support can take advantage of Firmware Retraction. The firmware converts E-only moves into retract/recover moves, using the firmware's tuned lengths and feedrates in place of the original E moves.",
      "codes": [
        "M209"
      ],
      "id": "RepRap.M209[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M209: Enable automatic retract",
      "url": "https://reprap.org/wiki/G-code#M209:_Enable_automatic_retract"
    }
  ],
  "M21": [
    {
      "brief": "",
      "codes": [
        "M21"
      ],
      "id": "Klipper.M21[0]",
      "parameters": [],
      "related": [],
      "source": "Klipper",
      "title": "Initialize SD card",
      "url": "https://www.klipper3d.org/G-Codes.html#virtual_sdcard"
    },
    {
      "brief": "",
      "codes": [
        "M21"
      ],
      "id": "RepRap.M21[0]",
      "parameters": [
        {
          "description": " SD card number (RepRapFirmware only, default 0)",
          "label": "Pnnn",
          "optional": true,
          "tag": "P",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M21: Initialize SD card",
      "url": "https://reprap.org/wiki/G-code#M21:_Initialize_SD_card"
    }
  ],
  "M210": [
    {
      "brief": "",
      "codes": [
        "M210"
      ],
      "id": "RepRap.M210[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M210: Set homing feedrates",
      "url": "https://reprap.org/wiki/G-code#M210:_Set_homing_feedrates"
    }
  ],
  "M211": [
    {
      "brief": "The boolean value S 1=enable or 0=disable controls state of software endstop.\nThe boolean value X, Y or Z 1=max endstop or 0=min endstop selects which endstop is controlled.",
      "codes": [
        "M211"
      ],
      "id": "RepRap.M211[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M211: Disable/Enable software endstops",
      "url": "https://reprap.org/wiki/G-code#M211:_Disable.2FEnable_software_endstops"
    }
  ],
  "M212": [
    {
      "brief": "This G-Code command is known to be available in the newer versions of PrintrBot's branch of Marlin. It may not be available in other firmware.",
      "codes": [
        "M212"
      ],
      "id": "RepRap.M212[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M212: Set Bed Level Sensor Offset",
      "url": "https://reprap.org/wiki/G-code#M212:_Set_Bed_Level_Sensor_Offset"
    }
  ],
  "M214": [
    {
      "brief": "",
      "codes": [
        "M214"
      ],
      "id": "RepRap.M214[0]",
      "parameters": [
        {
          "description": " A float representing the max and default millimeters per arc segment.  Must be greater than 0.",
          "label": "Pnnn",
          "optional": true,
          "tag": "P",
          "values": []
        },
        {
          "description": " A float representing the minimum allowable millimeters per arc segment.  Set to 0 to disable",
          "label": "Snnn",
          "optional": true,
          "tag": "S",
          "values": []
        },
        {
          "description": " An int representing the number of arcs to draw before correcting the small angle approximation.  Set to 0 to disable.",
          "label": "Nnnn",
          "optional": true,
          "tag": "N",
          "values": []
        },
        {
          "description": " An int representing the minimum number of segments per arcs of any radius, except when the results in segment lengths greater than or less than the minimum and maximum segment length.  Set to 0 to disable.",
          "label": "Rnnn",
          "optional": true,
          "tag": "R",
          "values": []
        },
        {
          "description": " An int representing the number of segments per second, unless this results in segment lengths greater than or less than the minimum and maximum segment length.  Set to 0 to disable.",
          "label": "Fnnn",
          "optional": true,
          "tag": "F",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M214: Set Arc configuration values",
      "url": "https://reprap.org/wiki/G-code#M214:_Set_Arc_configuration_values"
    }
  ],
  "M217": [
    {
      "brief": "If arguments are given, sets tool-change retract and prime length (mm), prime feedrate (mm/min), retract feedrate (mm/min), and park position/raise (mm) or Z raise (mm): S<length> P<prime_speed> R<retract_speed> X<xpos> Y<ypos> Z<zraise>. XY arguments require SINGLENOZZLE_SWAP_PARK. If no arguments are given, reports current values. Currently used to set the SINGLENOZZLE tool-change options in Marlin 2.0 and up. May be extended for other tool-changing systems in the future.",
      "codes": [
        "M217"
      ],
      "id": "RepRap.M217[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M217: Toolchange Parameters",
      "url": "https://reprap.org/wiki/G-code#M217:_Toolchange_Parameters"
    }
  ],
  "M218": [
    {
      "brief": "Sets hotend offset (in mm): T<extruder_number> X<offset_on_X> Y<offset_on_Y>.",
      "codes": [
        "M218"
      ],
      "id": "RepRap.M218[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M218: Set Hotend Offset",
      "url": "https://reprap.org/wiki/G-code#M218:_Set_Hotend_Offset"
    }
  ],
  "M22": [
    {
      "brief": "",
      "codes": [
        "M22"
      ],
      "id": "RepRap.M22[0]",
      "parameters": [
        {
          "description": " SD card number (RepRapFirmware only, default 0)",
          "label": "Pnnn",
          "optional": true,
          "tag": "P",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M22: Release SD card",
      "url": "https://reprap.org/wiki/G-code#M22:_Release_SD_card"
    }
  ],
  "M220": [
    {
      "brief": "",
      "codes": [
        "M220"
      ],
      "id": "Klipper.M220[0]",
      "parameters": [
        {
          "description": "",
          "label": "S<percent>",
          "optional": false,
          "tag": "S",
          "values": []
        }
      ],
      "related": [],
      "source": "Klipper",
      "title": "Set speed factor override percentage",
      "url": "https://www.klipper3d.org/G-Codes.html#g-code-commands"
    },
    {
      "brief": "",
      "codes": [
        "M220"
      ],
      "id": "RepRap.M220[0]",
      "parameters": [
        {
          "description": " Speed factor override percentage (0..100 or higher)",
          "label": "Snnn",
          "optional": true,
          "tag": "S",
          "values": []
        },
        {
          "description": " Restore active value from firmware (Buddy)",
          "label": "R",
          "optional": true,
          "tag": "R",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M220: Set speed factor override percentage",
      "url": "https://reprap.org/wiki/G-code#M220:_Set_speed_factor_override_percentage"
    },
    {
      "brief": "",
      "codes": [
        "M220"
      ],
      "id": "RepRap.M220[1]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M220: Turn off AUX V1.0.5",
      "url": "https://reprap.org/wiki/G-code#M220:_Turn_off_AUX_V1.0.5"
    }
  ],
  "M221": [
    {
      "brief": "",
      "codes": [
        "M221"
      ],
      "id": "Klipper.M221[0]",
      "parameters": [
        {
          "description": "",
          "label": "S<percent>",
          "optional": false,
          "tag": "S",
          "values": []
        }
      ],
      "related": [],
      "source": "Klipper",
      "title": "Set extrude factor override percentage",
      "url": "https://www.klipper3d.org/G-Codes.html#g-code-commands"
    },
    {
      "brief": "",
      "codes": [
        "M221"
      ],
      "id": "RepRap.M221[0]",
      "parameters": [
        {
          "description": " Extrude factor override percentage (0..100 or higher), default 100%",
          "label": "Snnn",
          "optional": true,
          "tag": "S",
          "values": []
        },
        {
          "description": " Extruder drive number (RepRapFirmware only), default 0",
          "label": "Dnnn",
          "optional": true,
          "tag": "D",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M221: Set extrude factor override percentage",
      "url": "https://reprap.org/wiki/G-code#M221:_Set_extrude_factor_override_percentage"
    },
    {
      "brief": "",
      "codes": [
        "M221"
      ],
      "id": "RepRap.M221[1]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M221: Turn on AUX V1.0.5",
      "url": "https://reprap.org/wiki/G-code#M221:_Turn_on_AUX_V1.0.5"
    }
  ],
  "M222": [
    {
      "brief": "",
      "codes": [
        "M222"
      ],
      "id": "RepRap.M222[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M222: Set speed of fast XY moves",
      "url": "https://reprap.org/wiki/G-code#M222:_Set_speed_of_fast_XY_moves"
    }
  ],
  "M223": [
    {
      "brief": "",
      "codes": [
        "M223"
      ],
      "id": "RepRap.M223[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M223: Set speed of fast Z moves",
      "url": "https://reprap.org/wiki/G-code#M223:_Set_speed_of_fast_Z_moves"
    }
  ],
  "M224": [
    {
      "brief": "",
      "codes": [
        "M224"
      ],
      "id": "RepRap.M224[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M224: Enable extruder during fast moves",
      "url": "https://reprap.org/wiki/G-code#M224:_Enable_extruder_during_fast_moves"
    }
  ],
  "M225": [
    {
      "brief": "",
      "codes": [
        "M225"
      ],
      "id": "RepRap.M225[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M225: Disable on extruder during fast moves",
      "url": "https://reprap.org/wiki/G-code#M225:_Disable_on_extruder_during_fast_moves"
    }
  ],
  "M226": [
    {
      "brief": "",
      "codes": [
        "M226"
      ],
      "id": "RepRap.M226[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M226: G-code Initiated Pause",
      "url": "https://reprap.org/wiki/G-code#M226:_G-code_Initiated_Pause"
    },
    {
      "brief": "",
      "codes": [
        "M226"
      ],
      "id": "RepRap.M226[1]",
      "parameters": [
        {
          "description": " pin number",
          "label": "Pnnn",
          "optional": true,
          "tag": "P",
          "values": []
        },
        {
          "description": " pin state",
          "label": "Snnn",
          "optional": true,
          "tag": "S",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M226: Wait for pin state",
      "url": "https://reprap.org/wiki/G-code#M226:_Wait_for_pin_state"
    }
  ],
  "M227": [
    {
      "brief": "",
      "codes": [
        "M227"
      ],
      "id": "RepRap.M227[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M227: Enable Automatic Reverse and Prime",
      "url": "https://reprap.org/wiki/G-code#M227:_Enable_Automatic_Reverse_and_Prime"
    }
  ],
  "M228": [
    {
      "brief": "",
      "codes": [
        "M228"
      ],
      "id": "RepRap.M228[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M228: Disable Automatic Reverse and Prime",
      "url": "https://reprap.org/wiki/G-code#M228:_Disable_Automatic_Reverse_and_Prime"
    }
  ],
  "M229": [
    {
      "brief": "",
      "codes": [
        "M229"
      ],
      "id": "RepRap.M229[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M229: Enable Automatic Reverse and Prime",
      "url": "https://reprap.org/wiki/G-code#M229:_Enable_Automatic_Reverse_and_Prime"
    }
  ],
  "M23": [
    {
      "brief": "",
      "codes": [
        "M23"
      ],
      "id": "Klipper.M23[0]",
      "parameters": [
        {
          "description": "",
          "label": "<filename>",
          "optional": false,
          "tag": "filename",
          "values": []
        }
      ],
      "related": [],
      "source": "Klipper",
      "title": "Select SD file",
      "url": "https://www.klipper3d.org/G-Codes.html#virtual_sdcard"
    },
    {
      "brief": "",
      "codes": [
        "M23"
      ],
      "id": "RepRap.M23[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M23: Select SD file",
      "url": "https://reprap.org/wiki/G-code#M23:_Select_SD_file"
    }
  ],
  "M230": [
    {
      "brief": "",
      "codes": [
        "M230"
      ],
      "id": "RepRap.M230[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M230: Disable / Enable Wait for Temperature Change",
      "url": "https://reprap.org/wiki/G-code#M230:_Disable_.2F_Enable_Wait_for_Temperature_Change"
    }
  ],
  "M231": [
    {
      "brief": " M231 S[OPS_MODE] X[Min_Distance] Y[Retract] Z[Backslash] F[RetractMove]",
      "codes": [
        "M231"
      ],
      "id": "RepRap.M231[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M231: Set OPS parameter",
      "url": "https://reprap.org/wiki/G-code#M231:_Set_OPS_parameter"
    }
  ],
  "M232": [
    {
      "brief": "",
      "codes": [
        "M232"
      ],
      "id": "RepRap.M232[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M232: Read and reset max. advance values",
      "url": "https://reprap.org/wiki/G-code#M232:_Read_and_reset_max._advance_values"
    }
  ],
  "M24": [
    {
      "brief": "",
      "codes": [
        "M24"
      ],
      "id": "Klipper.M24[0]",
      "parameters": [],
      "related": [],
      "source": "Klipper",
      "title": "Start/resume SD print",
      "url": "https://www.klipper3d.org/G-Codes.html#virtual_sdcard"
    },
    {
      "brief": "",
      "codes": [
        "M24"
      ],
      "id": "RepRap.M24[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M24: Start/resume SD print",
      "url": "https://reprap.org/wiki/G-code#M24:_Start.2Fresume_SD_print"
    }
  ],
  "M240": [
    {
      "brief": "",
      "codes": [
        "M240"
      ],
      "id": "RepRap.M240[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M240: Trigger camera",
      "url": "https://reprap.org/wiki/G-code#M240:_Trigger_camera"
    },
    {
      "brief": "",
      "codes": [
        "M240"
      ],
      "id": "RepRap.M240[1]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M240: Start conveyor belt motor / Echo off",
      "url": "https://reprap.org/wiki/G-code#M240:_Start_conveyor_belt_motor_.2F_Echo_off"
    }
  ],
  "M241": [
    {
      "brief": "",
      "codes": [
        "M241"
      ],
      "id": "RepRap.M241[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M241: Stop conveyor belt motor / echo on",
      "url": "https://reprap.org/wiki/G-code#M241:_Stop_conveyor_belt_motor_.2F_echo_on"
    }
  ],
  "M245": [
    {
      "brief": "",
      "codes": [
        "M245"
      ],
      "id": "RepRap.M245[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M245: Start cooler",
      "url": "https://reprap.org/wiki/G-code#M245:_Start_cooler"
    }
  ],
  "M246": [
    {
      "brief": "",
      "codes": [
        "M246"
      ],
      "id": "RepRap.M246[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M246: Stop cooler",
      "url": "https://reprap.org/wiki/G-code#M246:_Stop_cooler"
    }
  ],
  "M25": [
    {
      "brief": "",
      "codes": [
        "M25"
      ],
      "id": "Klipper.M25[0]",
      "parameters": [],
      "related": [],
      "source": "Klipper",
      "title": "Pause SD print",
      "url": "https://www.klipper3d.org/G-Codes.html#virtual_sdcard"
    },
    {
      "brief": "",
      "codes": [
        "M25"
      ],
      "id": "RepRap.M25[0]",
      "parameters": [
        {
          "description": " X position to park ",
          "label": "X",
          "optional": true,
          "tag": "X",
          "values": []
        },
        {
          "description": " Y position to park ",
          "label": "Y",
          "optional": true,
          "tag": "Y",
          "values": []
        },
        {
          "description": " Z raise before park ",
          "label": "Z",
          "optional": true,
          "tag": "Z",
          "values": []
        },
        {
          "description": " Set values [S0 = set to default values | S1 = set values] without pausing ",
          "label": "S",
          "optional": true,
          "tag": "S",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M25: Pause SD print",
      "url": "https://reprap.org/wiki/G-code#M25:_Pause_SD_print"
    }
  ],
  "M25.1": [
    {
      "brief": "",
      "codes": [
        "M25.1"
      ],
      "id": "RepRap.M25.1[0]",
      "parameters": [
        {
          "description": " (Optional) Stop and abort: once motion has stopped, discard the queued moves, abort the current job and abort all running macros",
          "label": "S1",
          "optional": true,
          "tag": "S",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M25.1: Feed hold",
      "url": "https://reprap.org/wiki/G-code#M25.1:_Feed_hold"
    }
  ],
  "M250": [
    {
      "brief": "",
      "codes": [
        "M250"
      ],
      "id": "RepRap.M250[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M250: Set LCD contrast",
      "url": "https://reprap.org/wiki/G-code#M250:_Set_LCD_contrast"
    }
  ],
  "M251": [
    {
      "brief": "",
      "codes": [
        "M251"
      ],
      "id": "RepRap.M251[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M251: Measure Z steps from homing stop (Delta printers)",
      "url": "https://reprap.org/wiki/G-code#M251:_Measure_Z_steps_from_homing_stop_.28Delta_printers.29"
    }
  ],
  "M256": [
    {
      "brief": "",
      "codes": [
        "M256"
      ],
      "id": "RepRap.M256[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M256: Set LCD brightness",
      "url": "https://reprap.org/wiki/G-code#M256:_Set_LCD_brightness"
    }
  ],
  "M26": [
    {
      "brief": "",
      "codes": [
        "M26"
      ],
      "id": "Klipper.M26[0]",
      "parameters": [
        {
          "description": "",
          "label": "S<offset>",
          "optional": false,
          "tag": "S",
          "values": []
        }
      ],
      "related": [],
      "source": "Klipper",
      "title": "Set SD position",
      "url": "https://www.klipper3d.org/G-Codes.html#virtual_sdcard"
    },
    {
      "brief": "",
      "codes": [
        "M26"
      ],
      "id": "RepRap.M26[0]",
      "parameters": [
        {
          "description": " File position from start of file in bytes",
          "label": "Snnn",
          "optional": true,
          "tag": "S",
          "values": []
        },
        {
          "description": " (Optional, RepRapFirmware 3.7 and later only) The G0/G1/G2/G3 command that was in effect at the specified file position, 0 to 3",
          "label": "Cn",
          "optional": true,
          "tag": "C",
          "values": []
        },
        {
          "description": " (Optional, RepRapFirmware only) Fraction of the first move to be skipped, default 0.0, must be less than 1.0",
          "label": "Pnnn",
          "optional": true,
          "tag": "P",
          "values": []
        },
        {
          "description": " (Optional, RepRapFirmware only) If the command at the specified file position is a G2 or G3 command and the P parameter is nonzero then two of these (e.g. X and Y if the XY plane is selected) are used to provide the coordinates of the centre of the arc.",
          "label": "Xnnn,Ynnn,Znnn",
          "optional": true,
          "tag": "X",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M26: Set SD position",
      "url": "https://reprap.org/wiki/G-code#M26:_Set_SD_position"
    }
  ],
  "M260": [
    {
      "brief": "Buffer and send data over the i2c bus. Use A to set the address from 0-127. Add up to 32 bytes to the buffer with each B. Send and reset the buffer with S.",
      "codes": [
        "M260"
      ],
      "id": "RepRap.M260[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M260: i2c Send Data",
      "url": "https://reprap.org/wiki/G-code#M260:_i2c_Send_Data"
    }
  ],
  "M260.1": [
    {
      "brief": "",
      "codes": [
        "M260.1"
      ],
      "id": "RepRap.M260.1[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M260.1: Modbus Write register(s)",
      "url": "https://reprap.org/wiki/G-code#M260.1:_Modbus_Write_register.28s.29"
    }
  ],
  "M261": [
    {
      "brief": "Request data (synchronously) from an i2c slave device. This command in basic form simply relays the received data to the host.",
      "codes": [
        "M261"
      ],
      "id": "RepRap.M261[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M261: i2c Request Data",
      "url": "https://reprap.org/wiki/G-code#M261:_i2c_Request_Data"
    }
  ],
  "M261.1": [
    {
      "brief": "Request data (synchronously) from a Modbus slave device.",
      "codes": [
        "M261.1"
      ],
      "id": "RepRap.M261.1[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M261.1: Modbus Read Input Registers",
      "url": "https://reprap.org/wiki/G-code#M261.1:_Modbus_Read_Input_Registers"
    }
  ],
  "M265": [
    {
      "brief": "Scan the external i2c bus for devices. Requires I2C_SCANNER option in the Marlin build.",
      "codes": [
        "M265"
      ],
      "id": "RepRap.M265[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M265: Scan i2c Bus",
      "url": "https://reprap.org/wiki/G-code#M265:_Scan_i2c_Bus"
    }
  ],
  "M27": [
    {
      "brief": "",
      "codes": [
        "M27"
      ],
      "id": "Klipper.M27[0]",
      "parameters": [],
      "related": [],
      "source": "Klipper",
      "title": "Report SD print status",
      "url": "https://www.klipper3d.org/G-Codes.html#virtual_sdcard"
    },
    {
      "brief": "",
      "codes": [
        "M27"
      ],
      "id": "RepRap.M27[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M27: Report SD print status",
      "url": "https://reprap.org/wiki/G-code#M27:_Report_SD_print_status"
    }
  ],
  "M28": [
    {
      "brief": "",
      "codes": [
        "M28"
      ],
      "id": "RepRap.M28[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M28: Begin write to SD card",
      "url": "https://reprap.org/wiki/G-code#M28:_Begin_write_to_SD_card"
    }
  ],
  "M280": [
    {
      "brief": "Set servo position absolute.",
      "codes": [
        "M280"
      ],
      "id": "RepRap.M280[0]",
      "parameters": [
        {
          "description": " Servo index",
          "label": "Pnnn",
          "optional": true,
          "tag": "P",
          "values": []
        },
        {
          "description": " Angle or microseconds",
          "label": "Snnn",
          "optional": true,
          "tag": "S",
          "values": []
        },
        {
          "description": " Invert polarity (RepRapFirmware only)",
          "label": "I1",
          "optional": true,
          "tag": "I",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M280: Set servo position",
      "url": "https://reprap.org/wiki/G-code#M280:_Set_servo_position"
    }
  ],
  "M281": [
    {
      "brief": "Set the angles for a servo's deployed (or selected) and stowed (or unselected) states. To activate this command in Marlin enable the EDITABLE_SERVO_ANGLES option.",
      "codes": [
        "M281"
      ],
      "id": "RepRap.M281[0]",
      "parameters": [
        {
          "description": " - Servo Index",
          "label": "P[index]",
          "optional": true,
          "tag": "P",
          "values": []
        },
        {
          "description": " - Deployed / Selected Angle",
          "label": "L[angle]",
          "optional": true,
          "tag": "L",
          "values": []
        },
        {
          "description": " - Stowed / Unselected Angle",
          "label": "U[angle]",
          "optional": true,
          "tag": "U",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M281: Set Servo Angles",
      "url": "https://reprap.org/wiki/G-code#M281:_Set_Servo_Angles"
    }
  ],
  "M282": [
    {
      "brief": "Detach servo. This disables the servo until its next move. To activate this command in Marlin enable the SERVO_DETACH_GCODE option.",
      "codes": [
        "M282"
      ],
      "id": "RepRap.M282[0]",
      "parameters": [
        {
          "description": " Servo index",
          "label": "Pnnn",
          "optional": true,
          "tag": "P",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M282: Detach Servo",
      "url": "https://reprap.org/wiki/G-code#M282:_Detach_Servo"
    }
  ],
  "M29": [
    {
      "brief": "",
      "codes": [
        "M29"
      ],
      "id": "RepRap.M29[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M29: Stop writing to SD card",
      "url": "https://reprap.org/wiki/G-code#M29:_Stop_writing_to_SD_card"
    }
  ],
  "M290": [
    {
      "brief": "",
      "codes": [
        "M290"
      ],
      "id": "RepRap.M290[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M290: Babystepping",
      "url": "https://reprap.org/wiki/G-code#M290:_Babystepping"
    }
  ],
  "M291": [
    {
      "brief": "",
      "codes": [
        "M291"
      ],
      "id": "RepRap.M291[0]",
      "parameters": [
        {
          "description": " The message to display, which must be enclosed in double quotation marks. If the message itself contains a double quotation mark, use two double quotation marks to represent it.",
          "label": "P\"message\"",
          "optional": true,
          "tag": "P",
          "values": []
        },
        {
          "description": " Optional title for the message box. Must be enclosed in double quotation marks too.",
          "label": "R\"message\"",
          "optional": true,
          "tag": "R",
          "values": []
        },
        {
          "description": " Message box mode (defaults to 1)",
          "label": "Sn",
          "optional": true,
          "tag": "S",
          "values": []
        },
        {
          "description": " Timeout in seconds, only legal for S=0 and S=1. The message will be cancelled after this amount of time, if the user does not cancel it before then. A zero or negative value means that the message does not time out (it may still be cancelled by the user if it has a Close button). In RepRapFirmware, the default timeout for messages that do not require acknowledgement is 10 seconds.",
          "label": "Tn",
          "optional": true,
          "tag": "T",
          "values": []
        },
        {
          "description": " 0 = no special action, 1 = display Z jog buttons alongside the message to allow the user to adjust the height of the print head",
          "label": "Zn",
          "optional": true,
          "tag": "Z",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M291: Display message and optionally wait for response",
      "url": "https://reprap.org/wiki/G-code#M291:_Display_message_and_optionally_wait_for_response"
    }
  ],
  "M292": [
    {
      "brief": "",
      "codes": [
        "M292"
      ],
      "id": "RepRap.M292[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M292: Acknowledge message",
      "url": "https://reprap.org/wiki/G-code#M292:_Acknowledge_message"
    }
  ],
  "M293": [
    {
      "brief": "Babystep Z upward by one increment according to settings. Requires EP_BABYSTEPPING. With `EMERGENCY_PARSER` babystepping is asynchronous and doesn't rely on the queue.",
      "codes": [
        "M293"
      ],
      "id": "RepRap.M293[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M293: Babystep Z+",
      "url": "https://reprap.org/wiki/G-code#M293:_Babystep_Z.2B"
    }
  ],
  "M294": [
    {
      "brief": "Babystep Z downward by one increment according to settings. Requires EP_BABYSTEPPING. With `EMERGENCY_PARSER` babystepping is asynchronous and doesn't rely on the queue.",
      "codes": [
        "M294"
      ],
      "id": "RepRap.M294[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M294: Babystep Z-",
      "url": "https://reprap.org/wiki/G-code#M294:_Babystep_Z-"
    }
  ],
  "M3": [
    {
      "brief": "",
      "codes": [
        "M3"
      ],
      "id": "RepRap.M3[0]",
      "parameters": [
        {
          "description": " Spindle RPM",
          "label": "Snnn",
          "optional": true,
          "tag": "S",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M3: Spindle On, Clockwise  (CNC specific)",
      "url": "https://reprap.org/wiki/G-code#M3:_Spindle_On.2C_Clockwise__.28CNC_specific.29"
    }
  ],
  "M30": [
    {
      "brief": "",
      "codes": [
        "M30"
      ],
      "id": "RepRap.M30[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M30: Delete a file on the SD card",
      "url": "https://reprap.org/wiki/G-code#M30:_Delete_a_file_on_the_SD_card"
    },
    {
      "brief": "- For Yaskawa and in grbl  \n- Same as M2 in Yaskawa G-code",
      "codes": [
        "M30"
      ],
      "id": "RepRap.M30[1]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M30:  Program Stop",
      "url": "https://reprap.org/wiki/G-code#M30:__Program_Stop"
    }
  ],
  "M300": [
    {
      "brief": "",
      "codes": [
        "M300"
      ],
      "id": "RepRap.M300[0]",
      "parameters": [
        {
          "description": " frequency in Hz",
          "label": "Snnn",
          "optional": true,
          "tag": "S",
          "values": []
        },
        {
          "description": " duration in milliseconds",
          "label": "Pnnn",
          "optional": true,
          "tag": "P",
          "values": []
        },
        {
          "description": " volume in rage 0 - 1",
          "label": "Vnnn",
          "optional": true,
          "tag": "V",
          "values": []
        },
        {
          "description": " custom buzzer port (only in RRF 3.6 or later, must be PWM-capable)",
          "label": "Cnnn",
          "optional": true,
          "tag": "C",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M300: Play beep sound",
      "url": "https://reprap.org/wiki/G-code#M300:_Play_beep_sound"
    }
  ],
  "M301": [
    {
      "brief": "",
      "codes": [
        "M301"
      ],
      "id": "RepRap.M301[0]",
      "parameters": [
        {
          "description": " heater number (Smoothie uses 'S', Redeem uses 'E')",
          "label": "Hnnn",
          "optional": true,
          "tag": "H",
          "values": []
        },
        {
          "description": " proportional (Kp)",
          "label": "Pnnn",
          "optional": true,
          "tag": "P",
          "values": []
        },
        {
          "description": " integral (Ki)",
          "label": "Innn",
          "optional": true,
          "tag": "I",
          "values": []
        },
        {
          "description": " derivative (Kd)",
          "label": "Dnnn",
          "optional": true,
          "tag": "D",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M301: Set PID parameters",
      "url": "https://reprap.org/wiki/G-code#M301:_Set_PID_parameters"
    }
  ],
  "M302": [
    {
      "brief": "",
      "codes": [
        "M302"
      ],
      "id": "RepRap.M302[0]",
      "parameters": [
        {
          "description": " Cold extrude minimum temperature (also in RepRapFirmware 2.02 and later)",
          "label": "Snnn",
          "optional": true,
          "tag": "S",
          "values": []
        },
        {
          "description": " Cold extrude allow state (RepRapFirmware)",
          "label": "Pnnn",
          "optional": true,
          "tag": "P",
          "values": []
        },
        {
          "description": " Cold retraction minimum temperature (RepRapFirmware 2.02 and later)",
          "label": "Rnnn",
          "optional": true,
          "tag": "R",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M302: Allow cold extrudes",
      "url": "https://reprap.org/wiki/G-code#M302:_Allow_cold_extrudes"
    }
  ],
  "M303": [
    {
      "brief": "PID Tuning refers to a control algorithm used in some repraps to tune heating behavior for hot ends and heated beds. This command generates Proportional (Kp), Integral (Ki), and Derivative (Kd) values for the hotend or bed (E-1). Send the appropriate code and wait for the output to update the firmware.\nHot end usage:\n M303 S<temperature> C<cycles>\nBed usage (repetier, not sure whether cycles work here):\n M303 P1 S<temperature>\nBed usage (others):\n M303 E-1 C<cycles> S<temperature>",
      "codes": [
        "M303"
      ],
      "id": "RepRap.M303[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M303: Run PID tuning",
      "url": "https://reprap.org/wiki/G-code#M303:_Run_PID_tuning"
    }
  ],
  "M304": [
    {
      "brief": "",
      "codes": [
        "M304"
      ],
      "id": "RepRap.M304[0]",
      "parameters": [
        {
          "description": " proportional (Kp)",
          "label": "Pnnn",
          "optional": true,
          "tag": "P",
          "values": []
        },
        {
          "description": " integral (Ki)",
          "label": "Innn",
          "optional": true,
          "tag": "I",
          "values": []
        },
        {
          "description": " derivative (Kd)",
          "label": "Dnnn",
          "optional": true,
          "tag": "D",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M304: Set PID parameters - Bed",
      "url": "https://reprap.org/wiki/G-code#M304:_Set_PID_parameters_-_Bed"
    }
  ],
  "M304 in RepRapPro version of Marlin": [
    {
      "brief": "In the RepRapPro version of Marlin ( https://github.com/reprappro/Marlin ) M304 is used to set thermistor values (as M305 is in later firmwares). RRP Marlin calculates temperatures on the fly, rather than using a temperature table. M304 Sets the parameters for temperature measurement.",
      "codes": [
        "M304 in RepRapPro version of Marlin"
      ],
      "id": "RepRap.M304 in RepRapPro version of Marlin[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M304 in RepRapPro version of Marlin: Set thermistor values",
      "url": "https://reprap.org/wiki/G-code#M304_in_RepRapPro_version_of_Marlin:_Set_thermistor_values"
    }
  ],
  "M305": [
    {
      "brief": "",
      "codes": [
        "M305"
      ],
      "id": "RepRap.M305[0]",
      "parameters": [
        {
          "description": " Heater number, or virtual heater number",
          "label": "Pnnn",
          "optional": true,
          "tag": "P",
          "values": []
        },
        {
          "description": " Heater name (optional, RepRapFirmware only)",
          "label": "S\"name\"",
          "optional": true,
          "tag": "S",
          "values": []
        },
        {
          "description": " (for thermistor sensors) Thermistor resistance at 25C",
          "label": "Tnnn",
          "optional": true,
          "tag": "T",
          "values": []
        },
        {
          "description": " (for MAX31856-based thermocouple sensors) The thermistor type letter, default K",
          "label": "T\"c\"",
          "optional": true,
          "tag": "T",
          "values": []
        },
        {
          "description": " Beta value, or the reciprocal of the Steinhart-Hart thermistor model B coefficient",
          "label": "Bnnn",
          "optional": true,
          "tag": "B",
          "values": []
        },
        {
          "description": " Steinhart-Hart C coefficient (MK4duo and RepRapFirmware 1.17 and later), default 0",
          "label": "Cnnn",
          "optional": true,
          "tag": "C",
          "values": []
        },
        {
          "description": " Series resistor value",
          "label": "Rnnn",
          "optional": true,
          "tag": "R",
          "values": []
        },
        {
          "description": " ADC low offset correction, default 0",
          "label": "Lnnn",
          "optional": true,
          "tag": "L",
          "values": []
        },
        {
          "description": " ADC high offset correction, default 0",
          "label": "Hnnn",
          "optional": true,
          "tag": "H",
          "values": []
        },
        {
          "description": " Heater ADC channel, or thermocouple or PT100 or current loop adapter channel, defaults to the same value as the P parameter",
          "label": "Xnnn",
          "optional": true,
          "tag": "X",
          "values": []
        },
        {
          "description": " (where nn is 50 or 60) If the sensor interface uses a MAX31856 thermocouple chip or MAX31865 PT100 chip, this is the local mains frequency. Readings will be timed to optimise rejection of interference at this frequency.",
          "label": "Fnn ",
          "optional": true,
          "tag": "F",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M305: Set thermistor and ADC parameters",
      "url": "https://reprap.org/wiki/G-code#M305:_Set_thermistor_and_ADC_parameters"
    }
  ],
  "M306": [
    {
      "brief": "Auto-tune the MPC system to find stable values",
      "codes": [
        "M306"
      ],
      "id": "Marlin.M306[manual]",
      "parameters": [
        {
          "description": "Autotune the active extruder (ignores E parameter)",
          "label": "[T<flag>]",
          "optional": true,
          "since": "2.1.0.0",
          "tag": "T",
          "values": [
            {
              "type": "flag"
            }
          ]
        },
        {
          "description": "Extruder index. Default 0.",
          "label": "[E<index>]",
          "optional": true,
          "since": "2.1.0.0",
          "tag": "E",
          "values": [
            {
              "tag": "index",
              "type": "int"
            }
          ]
        },
        {
          "description": "Heater power (watts)",
          "label": "[P<value>]",
          "optional": true,
          "since": "2.1.0.0",
          "tag": "P",
          "values": [
            {
              "tag": "value",
              "type": "float"
            }
          ]
        },
        {
          "description": "Block heat capacity.",
          "label": "[C<value>]",
          "optional": true,
          "since": "2.1.0.0",
          "tag": "C",
          "values": [
            {
              "tag": "value",
              "type": "float"
            }
          ]
        },
        {
          "description": "Sensor responsiveness (trasfer coefficient / heat capacity)",
          "label": "[R<value>]",
          "optional": true,
          "since": "2.1.0.0",
          "tag": "R",
          "values": [
            {
              "tag": "value",
              "type": "float"
            }
          ]
        },
        {
          "description": "Ambient heat transfer coefficient (no fan)",
          "label": "[A<value>]",
          "optional": true,
          "since": "2.1.0.0",
          "tag": "A",
          "values": [
            {
              "tag": "value",
              "type": "float"
            }
          ]
        },
        {
          "description": "Ambient heat transfer coefficient (fan on full)",
          "label": "[F<value>]",
          "optional": true,
          "since": "2.1.0.0",
          "tag": "F",
          "values": [
            {
              "tag": "value",
              "type": "float"
            }
          ]
        }
      ],
      "related": [],
      "source": "Marlin",
      "title": "MPC autotune",
      "url": "https://github.com/MarlinFirmware/Marlin/pull/23751"
    },
    {
      "brief": "",
      "codes": [
        "M306"
      ],
      "id": "RepRap.M306[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M306: Set home offset calculated from toolhead position",
      "url": "https://reprap.org/wiki/G-code#M306:_Set_home_offset_calculated_from_toolhead_position"
    }
  ],
  "M307": [
    {
      "brief": "",
      "codes": [
        "M307"
      ],
      "id": "RepRap.M307[0]",
      "parameters": [
        {
          "description": " Heater number (0 is usually the bed heater)",
          "label": "Hn",
          "optional": true,
          "tag": "H",
          "values": []
        },
        {
          "description": " gAin, expressed as ultimate temperature rise obtained in degC divided by the PWM fraction. For example, if G=180 then at 50% PWM the ultimate temperature rise would be 90C.",
          "label": "Annn",
          "optional": true,
          "tag": "A",
          "values": []
        },
        {
          "description": " dominant time Constant of the heating process in seconds",
          "label": "Cnnn",
          "optional": true,
          "tag": "C",
          "values": []
        },
        {
          "description": " Dead time in seconds",
          "label": "Dnnn",
          "optional": true,
          "tag": "D",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M307: Set or report heating process parameters",
      "url": "https://reprap.org/wiki/G-code#M307:_Set_or_report_heating_process_parameters"
    }
  ],
  "M308": [
    {
      "brief": "",
      "codes": [
        "M308"
      ],
      "id": "RepRap.M308[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M308: Set or report sensor parameters",
      "url": "https://reprap.org/wiki/G-code#M308:_Set_or_report_sensor_parameters"
    }
  ],
  "M309": [
    {
      "brief": "",
      "codes": [
        "M309"
      ],
      "id": "RepRap.M309[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M309: Set or report heater feedforward",
      "url": "https://reprap.org/wiki/G-code#M309:_Set_or_report_heater_feedforward"
    }
  ],
  "M31": [
    {
      "brief": "",
      "codes": [
        "M31"
      ],
      "id": "RepRap.M31[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M31: Output time since last <code>M109</code> or SD card start to serial",
      "url": "https://reprap.org/wiki/G-code#M31:_Output_time_since_last_.3Ccode.3EM109.3C.2Fcode.3E_or_SD_card_start_to_serial"
    }
  ],
  "M310": [
    {
      "brief": "",
      "codes": [
        "M310"
      ],
      "id": "RepRap.M310[0]",
      "parameters": [
        {
          "description": " autotune C+R values",
          "label": "A",
          "optional": true,
          "tag": "A",
          "values": []
        },
        {
          "description": " force model self-test state (0=off 1=on) during autotune using current values",
          "label": "F",
          "optional": true,
          "tag": "F",
          "values": []
        },
        {
          "description": " set 0=disable 1=enable",
          "label": "Snnn",
          "optional": true,
          "tag": "S",
          "values": []
        },
        {
          "description": " resistance index position (0-15)",
          "label": "Innn",
          "optional": true,
          "tag": "I",
          "values": []
        },
        {
          "description": " resistance value at index (K/W; requires :Innn)",
          "label": "Rnnn",
          "optional": true,
          "tag": "R",
          "values": []
        },
        {
          "description": " power (W)",
          "label": "Pnnn",
          "optional": true,
          "tag": "P",
          "values": []
        },
        {
          "description": " capacitance (J/K)",
          "label": "Cnnn",
          "optional": true,
          "tag": "C",
          "values": []
        },
        {
          "description": " beep and warn when reaching warning threshold 0=disable 1=enable (default: 1)",
          "label": "Bnnn",
          "optional": true,
          "tag": "B",
          "values": []
        },
        {
          "description": " error threshold (K/s; default in variant)",
          "label": "Ennn",
          "optional": true,
          "tag": "E",
          "values": []
        },
        {
          "description": "' warning threshold (K/s; default in variant)",
          "label": "Wnnn",
          "optional": true,
          "tag": "W",
          "values": []
        },
        {
          "description": " ambient temperature correction (K; default in variant)",
          "label": "Tnnn",
          "optional": true,
          "tag": "T",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M310: Temperature model settings",
      "url": "https://reprap.org/wiki/G-code#M310:_Temperature_model_settings"
    }
  ],
  "M32": [
    {
      "brief": "",
      "codes": [
        "M32"
      ],
      "id": "RepRap.M32[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M32: Select file and start SD print",
      "url": "https://reprap.org/wiki/G-code#M32:_Select_file_and_start_SD_print"
    }
  ],
  "M320": [
    {
      "brief": "",
      "codes": [
        "M320"
      ],
      "id": "RepRap.M320[0]",
      "parameters": [
        {
          "description": " if greater than 0, activate and store persistently in EEPROM",
          "label": "Snnn",
          "optional": true,
          "tag": "S",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M320: Activate autolevel (Repetier)",
      "url": "https://reprap.org/wiki/G-code#M320:_Activate_autolevel_.28Repetier.29"
    }
  ],
  "M321": [
    {
      "brief": "",
      "codes": [
        "M321"
      ],
      "id": "RepRap.M321[0]",
      "parameters": [
        {
          "description": " if greater than 0, deactivate and store persistently in EEPROM",
          "label": "Snnn",
          "optional": true,
          "tag": "S",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M321: Deactivate autolevel (Repetier)",
      "url": "https://reprap.org/wiki/G-code#M321:_Deactivate_autolevel_.28Repetier.29"
    }
  ],
  "M322": [
    {
      "brief": "",
      "codes": [
        "M322"
      ],
      "id": "RepRap.M322[0]",
      "parameters": [
        {
          "description": " if greater than 0, also reset the matrix values saved EEPROM",
          "label": "Snnn",
          "optional": true,
          "tag": "S",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M322: Reset autolevel matrix (Repetier)",
      "url": "https://reprap.org/wiki/G-code#M322:_Reset_autolevel_matrix_.28Repetier.29"
    }
  ],
  "M323": [
    {
      "brief": "",
      "codes": [
        "M323"
      ],
      "id": "RepRap.M323[0]",
      "parameters": [
        {
          "description": " 0 (disable correction) or 1 (enable correction)",
          "label": "Snnn",
          "optional": true,
          "tag": "S",
          "values": []
        },
        {
          "description": " 1 (store correction state persistently in EEPROM)",
          "label": "Pnnn",
          "optional": true,
          "tag": "P",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M323: Distortion correction on/off (Repetier)",
      "url": "https://reprap.org/wiki/G-code#M323:_Distortion_correction_on.2Foff_.28Repetier.29"
    }
  ],
  "M33": [
    {
      "brief": "Get the long name for a file or folder on the SD card from a dos path. Introduced in Marlin firmware 1.1.0 September 2015.\nExample input:\n M33 miscel~1/armchair/armcha~1.gco\nExample output: \n /Miscellaneous/Armchair/Armchair.gcode",
      "codes": [
        "M33"
      ],
      "id": "RepRap.M33[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M33: Get the long name for an SD card file or folder",
      "url": "https://reprap.org/wiki/G-code#M33:_Get_the_long_name_for_an_SD_card_file_or_folder"
    },
    {
      "brief": "Stop the printing from SD and save all position in restart.gcode for restart printing in future",
      "codes": [
        "M33"
      ],
      "id": "RepRap.M33[1]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M33: Stop and Close File and save restart.gcode",
      "url": "https://reprap.org/wiki/G-code#M33:_Stop_and_Close_File_and_save_restart.gcode"
    }
  ],
  "M34": [
    {
      "brief": "",
      "codes": [
        "M34"
      ],
      "id": "RepRap.M34[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M34: Set SD file sorting options",
      "url": "https://reprap.org/wiki/G-code#M34:_Set_SD_file_sorting_options"
    }
  ],
  "M340": [
    {
      "brief": "(Repetier only ,Marlin see M280)\nM340 P<servoId> S<pulseInUS>   / ServoID = 0..3  pulseInUs = 500..2500\nServos are controlled by a pulse width normally between 500 and 2500 with 1500ms in center position. 0 turns servo off.",
      "codes": [
        "M340"
      ],
      "id": "RepRap.M340[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M340: Control the servos",
      "url": "https://reprap.org/wiki/G-code#M340:_Control_the_servos"
    }
  ],
  "M35": [
    {
      "brief": "",
      "codes": [
        "M35"
      ],
      "id": "RepRap.M35[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M35: Upload firmware NEXTION from SD",
      "url": "https://reprap.org/wiki/G-code#M35:_Upload_firmware_NEXTION_from_SD"
    }
  ],
  "M350": [
    {
      "brief": "Sets microstepping mode.\nWarning: Steps per unit remains unchanged; except that in RepRapFirmware the steps/mm will be adjusted automatically.",
      "codes": [
        "M350"
      ],
      "id": "RepRap.M350[0]",
      "parameters": [
        {
          "description": " Set stepping mode for all drivers (not supported by RepRapFirmware)",
          "label": "Snn",
          "optional": true,
          "tag": "S",
          "values": []
        },
        {
          "description": " Set stepping mode for the X axis",
          "label": "Xnn",
          "optional": true,
          "tag": "X",
          "values": []
        },
        {
          "description": " Set stepping mode for the Y axis",
          "label": "Ynn",
          "optional": true,
          "tag": "Y",
          "values": []
        },
        {
          "description": " Set stepping mode for the Z axis",
          "label": "Znn",
          "optional": true,
          "tag": "Z",
          "values": []
        },
        {
          "description": " Set stepping mode for Extruder 0 (for RepRapFirmware use Enn:nn:nn etc. for multiple extruders)",
          "label": "Enn",
          "optional": true,
          "tag": "E",
          "values": []
        },
        {
          "description": " Set stepping mode for Extruder 1 (not supported by RepRapFirmware, see above)",
          "label": "Bnn",
          "optional": true,
          "tag": "B",
          "values": []
        },
        {
          "description": " Enable (nn=1) or disable (nn=0) microstep interpolation mode for the specified drivers, if they support it (RepRapFirmware only)",
          "label": "Inn",
          "optional": true,
          "tag": "I",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M350: Set microstepping mode",
      "url": "https://reprap.org/wiki/G-code#M350:_Set_microstepping_mode"
    }
  ],
  "M351": [
    {
      "brief": "",
      "codes": [
        "M351"
      ],
      "id": "RepRap.M351[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M351: Toggle MS1 MS2 pins directly",
      "url": "https://reprap.org/wiki/G-code#M351:_Toggle_MS1_MS2_pins_directly"
    }
  ],
  "M355": [
    {
      "brief": "",
      "codes": [
        "M355"
      ],
      "id": "RepRap.M355[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M355: Turn case lights on/off",
      "url": "https://reprap.org/wiki/G-code#M355:_Turn_case_lights_on.2Foff"
    }
  ],
  "M36": [
    {
      "brief": "",
      "codes": [
        "M36"
      ],
      "id": "RepRap.M36[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M36: Return file information",
      "url": "https://reprap.org/wiki/G-code#M36:_Return_file_information"
    }
  ],
  "M36.1": [
    {
      "brief": "",
      "codes": [
        "M36.1"
      ],
      "id": "RepRap.M36.1[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M36.1: Return embedded thumbnail data",
      "url": "https://reprap.org/wiki/G-code#M36.1:_Return_embedded_thumbnail_data"
    }
  ],
  "M360": [
    {
      "brief": "",
      "codes": [
        "M360"
      ],
      "id": "RepRap.M360[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M360: Report firmware configuration",
      "url": "https://reprap.org/wiki/G-code#M360:_Report_firmware_configuration"
    },
    {
      "brief": "The arms move into a position where the Theta steering arm is parallel to the top platform edge. The user then calibrates the position by moving the arms with the jog buttons in software like pronterface until it is perfectly parallel. Using M114 will then display the calibration offset that can then be programmed into the unit using M206 (Home offset) X represents Theta.\nSmoothieware: M360 P0 will take the current position as parallel to the platform edge, and store the offset in the homing trim offset (M666)  No further user interaction is needed.",
      "codes": [
        "M360"
      ],
      "id": "RepRap.M360[1]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M360: SCARA Move to Theta 0 degree position",
      "url": "https://reprap.org/wiki/G-code#M360:_SCARA_Move_to_Theta_0_degree_position"
    }
  ],
  "M361": [
    {
      "brief": "Theta move to 90 degrees with platform edge. User calibrates by using jog arms to place exactly 90 degrees. Steps per degree can then be read out by using M114, and programmed using M92. X represents Theta. Program Y (Psi) to the same value initially. Remember to repeat M360 after adjusting steps per degree.\nSmoothieware: M360 P0 will accept the current position as 90deg to platform edge. New steps per angle is calculated and entered into memory (M92)  No further user interaction is required, except to redo M360.",
      "codes": [
        "M361"
      ],
      "id": "RepRap.M361[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M361: SCARA Move to Theta 90 degree position",
      "url": "https://reprap.org/wiki/G-code#M361:_SCARA_Move_to_Theta_90_degree_position"
    }
  ],
  "M362": [
    {
      "brief": "Arms move to Psi 0 degree. Check only after other Theta calibrations",
      "codes": [
        "M362"
      ],
      "id": "RepRap.M362[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M362: SCARA Move to Psi 0 degree position",
      "url": "https://reprap.org/wiki/G-code#M362:_SCARA_Move_to_Psi_0_degree_position"
    }
  ],
  "M363": [
    {
      "brief": "Arms move to Psi 90 degree. Check only after other Theta calibrations",
      "codes": [
        "M363"
      ],
      "id": "RepRap.M363[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M363: SCARA Move to Psi 90 degree position",
      "url": "https://reprap.org/wiki/G-code#M363:_SCARA_Move_to_Psi_90_degree_position"
    }
  ],
  "M364": [
    {
      "brief": "Move arms to form a 90 degree angle between the inner and outer Psi arms. Calibrate by moving until angle is exactly 90 degree. Read out with M114, and calibrate value into Home offset M206. Psi is represented by Y.\nSmoothieware: M364 P0 will accept the current position as 90deg between arms. The offset is stored as a trim offset (M666) and no further user interaction is required except to save all changes via M500.",
      "codes": [
        "M364"
      ],
      "id": "RepRap.M364[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M364: Move to Psi + Theta 90 degree position",
      "url": "https://reprap.org/wiki/G-code#M364:_Move_to_Psi_.2B_Theta_90_degree_position"
    }
  ],
  "M365": [
    {
      "brief": "Adjust X Y and Z scaling by entering the factor. 100% scaling (default) is represented by 1",
      "codes": [
        "M365"
      ],
      "id": "RepRap.M365[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M365: SCARA scaling factor",
      "url": "https://reprap.org/wiki/G-code#M365:_SCARA_scaling_factor"
    }
  ],
  "M366": [
    {
      "brief": "Executing this command translates the calculated trim values of the SCARA calibration to real home offsets. This prevents the home and trim movement after calibration.",
      "codes": [
        "M366"
      ],
      "id": "RepRap.M366[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M366: SCARA convert trim",
      "url": "https://reprap.org/wiki/G-code#M366:_SCARA_convert_trim"
    }
  ],
  "M37": [
    {
      "brief": "",
      "codes": [
        "M37"
      ],
      "id": "RepRap.M37[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M37: Simulation mode",
      "url": "https://reprap.org/wiki/G-code#M37:_Simulation_mode"
    }
  ],
  "M370": [
    {
      "brief": "Clear the map and prepare for calibration",
      "codes": [
        "M370"
      ],
      "id": "RepRap.M370[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M370: Morgan manual bed level - clear map",
      "url": "https://reprap.org/wiki/G-code#M370:_Morgan_manual_bed_level_-_clear_map"
    }
  ],
  "M371": [
    {
      "brief": "Move to the next position for calibration. User moves the bed towards the hotend until it just touches",
      "codes": [
        "M371"
      ],
      "id": "RepRap.M371[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M371: Move to next calibration position",
      "url": "https://reprap.org/wiki/G-code#M371:_Move_to_next_calibration_position"
    }
  ],
  "M372": [
    {
      "brief": "The position of the bed is recorded and the machine moves to the next position. Repeat until all positions programmed",
      "codes": [
        "M372"
      ],
      "id": "RepRap.M372[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M372: Record calibration value, and move to next position",
      "url": "https://reprap.org/wiki/G-code#M372:_Record_calibration_value.2C_and_move_to_next_position"
    }
  ],
  "M373": [
    {
      "brief": "End calibration mode and enable z correction matrix. Does not save current matrix",
      "codes": [
        "M373"
      ],
      "id": "RepRap.M373[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M373: End bed level calibration mode",
      "url": "https://reprap.org/wiki/G-code#M373:_End_bed_level_calibration_mode"
    }
  ],
  "M374": [
    {
      "brief": "Saves the calibration grid.",
      "codes": [
        "M374"
      ],
      "id": "RepRap.M374[0]",
      "parameters": [
        {
          "description": " (Smoothieware only) Extension of the grid file",
          "label": "extension",
          "optional": true,
          "tag": "e",
          "values": []
        },
        {
          "description": " (RepRapFirmware only) Name of the file to save to",
          "label": "P\"filename\"",
          "optional": true,
          "tag": "P",
          "values": []
        },
        {
          "description": " (Smoothieware only) Also save the M206 Z homing offset into the grid file",
          "label": "Z",
          "optional": true,
          "tag": "Z",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M374: Save calibration grid",
      "url": "https://reprap.org/wiki/G-code#M374:_Save_calibration_grid"
    }
  ],
  "M375": [
    {
      "brief": "Displays the bed level calibration matrix (Marlin), or loads the grid matrix file (Smoothieware and RepRapFirmware)",
      "codes": [
        "M375"
      ],
      "id": "RepRap.M375[0]",
      "parameters": [
        {
          "description": " (Smoothieware only)",
          "label": "extension",
          "optional": true,
          "tag": "e",
          "values": []
        },
        {
          "description": " (RepRapFirmware only)",
          "label": "P\"filename\"",
          "optional": true,
          "tag": "P",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M375: Display matrix / Load Matrix",
      "url": "https://reprap.org/wiki/G-code#M375:_Display_matrix_.2F_Load_Matrix"
    }
  ],
  "M376": [
    {
      "brief": "",
      "codes": [
        "M376"
      ],
      "id": "RepRap.M376[0]",
      "parameters": [
        {
          "description": " Height (mm) over which to taper off the bed compensation",
          "label": "Hnnn",
          "optional": true,
          "tag": "H",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M376: Set bed compensation taper",
      "url": "https://reprap.org/wiki/G-code#M376:_Set_bed_compensation_taper"
    }
  ],
  "M38": [
    {
      "brief": "Used to compute a hash of a file on the SD card. Examples:\n > M38 gcodes/myfile.g\n > Cannot find file\n > M38 www/reprap.htm\n > 91199139dbfadac15a18cfb962dfd4853db83999\nReturns a hexadecimal string which is the SHA1 of the file. If the file cannot be found, then the string \"Cannot find file\" is returned instead.",
      "codes": [
        "M38"
      ],
      "id": "RepRap.M38[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M38 Compute SHA1 hash of target file",
      "url": "https://reprap.org/wiki/G-code#M38_Compute_SHA1_hash_of_target_file"
    }
  ],
  "M380": [
    {
      "brief": "",
      "codes": [
        "M380"
      ],
      "id": "RepRap.M380[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M380: Activate solenoid",
      "url": "https://reprap.org/wiki/G-code#M380:_Activate_solenoid"
    }
  ],
  "M381": [
    {
      "brief": "",
      "codes": [
        "M381"
      ],
      "id": "RepRap.M381[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M381: Disable all solenoids",
      "url": "https://reprap.org/wiki/G-code#M381:_Disable_all_solenoids"
    }
  ],
  "M39": [
    {
      "brief": "",
      "codes": [
        "M39"
      ],
      "id": "RepRap.M39[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M39 Report SD card information",
      "url": "https://reprap.org/wiki/G-code#M39_Report_SD_card_information"
    }
  ],
  "M4": [
    {
      "brief": "",
      "codes": [
        "M4"
      ],
      "id": "RepRap.M4[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M4: Spindle On, Counter-Clockwise (CNC specific)",
      "url": "https://reprap.org/wiki/G-code#M4:_Spindle_On.2C_Counter-Clockwise_.28CNC_specific.29"
    }
  ],
  "M40": [
    {
      "brief": "If your RepRap machine can eject the parts it has built off the bed, this command executes the eject cycle. This usually involves cooling the bed and then performing a sequence of movements that remove the printed parts from it. The X, Y and Z position of the machine at the end of this cycle are undefined (though they can be found out using the M114 command, q.v.).\nSee also M240 and M241 below.",
      "codes": [
        "M40"
      ],
      "id": "RepRap.M40[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M40: Eject",
      "url": "https://reprap.org/wiki/G-code#M40:_Eject"
    }
  ],
  "M400": [
    {
      "brief": "",
      "codes": [
        "M400"
      ],
      "id": "Klipper.M400[0]",
      "parameters": [],
      "related": [],
      "source": "Klipper",
      "title": "Wait for current moves to finish",
      "url": "https://www.klipper3d.org/G-Codes.html#g-code-commands"
    },
    {
      "brief": "",
      "codes": [
        "M400"
      ],
      "id": "RepRap.M400[0]",
      "parameters": [
        {
          "description": " (Optional, RepRapFirmware 3.5 and later only, default 0) Accepted but has no effect: the axes and extruders are released as described below whether S0 or S1 is given",
          "label": "Sn",
          "optional": true,
          "tag": "S",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M400: Wait for current moves to finish",
      "url": "https://reprap.org/wiki/G-code#M400:_Wait_for_current_moves_to_finish"
    }
  ],
  "M401": [
    {
      "brief": "",
      "codes": [
        "M401"
      ],
      "id": "RepRap.M401[0]",
      "parameters": [
        {
          "description": " S Set BLTouch HS Mode (Marlin 2.0.9.3+ with  enabled.)",
          "label": "BLTOUCH",
          "optional": true,
          "tag": "B",
          "values": []
        },
        {
          "description": " H Report current BLTouch HS Mode (Marlin 2.0.9.4+ with  enabled.)",
          "label": "BLTOUCH",
          "optional": true,
          "tag": "B",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M401: Deploy Z Probe",
      "url": "https://reprap.org/wiki/G-code#M401:_Deploy_Z_Probe"
    }
  ],
  "M402": [
    {
      "brief": "",
      "codes": [
        "M402"
      ],
      "id": "RepRap.M402[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M402: Stow Z Probe",
      "url": "https://reprap.org/wiki/G-code#M402:_Stow_Z_Probe"
    }
  ],
  "M403": [
    {
      "brief": "",
      "codes": [
        "M403"
      ],
      "id": "RepRap.M403[0]",
      "parameters": [
        {
          "description": " Extruder number",
          "label": "E",
          "optional": true,
          "tag": "E",
          "values": []
        },
        {
          "description": " Filament type",
          "label": "F",
          "optional": true,
          "tag": "F",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M403: Set filament type (material) for particular extruder and notify the MMU",
      "url": "https://reprap.org/wiki/G-code#M403:_Set_filament_type_.28material.29_for_particular_extruder_and_notify_the_MMU"
    }
  ],
  "M404": [
    {
      "brief": "",
      "codes": [
        "M404"
      ],
      "id": "RepRap.M404[0]",
      "parameters": [
        {
          "description": " Filament diameter (in mm)",
          "label": "Nnnn",
          "optional": true,
          "tag": "N",
          "values": []
        },
        {
          "description": " Nozzle diameter (in mm)",
          "label": "Dnnn",
          "optional": true,
          "tag": "D",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M404: Filament diameter",
      "url": "https://reprap.org/wiki/G-code#M404:_Filament_diameter"
    }
  ],
  "M405": [
    {
      "brief": "",
      "codes": [
        "M405"
      ],
      "id": "RepRap.M405[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M405: Filament Sensor on",
      "url": "https://reprap.org/wiki/G-code#M405:_Filament_Sensor_on"
    }
  ],
  "M406": [
    {
      "brief": "",
      "codes": [
        "M406"
      ],
      "id": "RepRap.M406[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M406: Filament Sensor off",
      "url": "https://reprap.org/wiki/G-code#M406:_Filament_Sensor_off"
    }
  ],
  "M407": [
    {
      "brief": "",
      "codes": [
        "M407"
      ],
      "id": "RepRap.M407[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M407: Display filament diameter",
      "url": "https://reprap.org/wiki/G-code#M407:_Display_filament_diameter"
    }
  ],
  "M408": [
    {
      "brief": "This command is deprecated in RepRapFirmware 3.3 and later. Support for it will be removed in a future release. Use M409 instead.",
      "codes": [
        "M408"
      ],
      "id": "RepRap.M408[0]",
      "parameters": [
        {
          "description": " Response type",
          "label": "Snnn",
          "optional": true,
          "tag": "S",
          "values": []
        },
        {
          "description": " Response sequence number",
          "label": "Rnnn",
          "optional": true,
          "tag": "R",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M408: Report JSON-style response",
      "url": "https://reprap.org/wiki/G-code#M408:_Report_JSON-style_response"
    }
  ],
  "M409": [
    {
      "brief": "",
      "codes": [
        "M409"
      ],
      "id": "RepRap.M409[0]",
      "parameters": [
        {
          "description": " Key string, default empty",
          "label": "K\"key\"",
          "optional": true,
          "tag": "K",
          "values": []
        },
        {
          "description": " Flags string, default empty",
          "label": "F\"flags\"",
          "optional": true,
          "tag": "F",
          "values": []
        },
        {
          "description": " Pass through request to RepRapFirmware (only for SBC mode, v3.5.2 or later)",
          "label": "Rnnn",
          "optional": true,
          "tag": "R",
          "values": []
        },
        {
          "description": " Increment sequence number of the given key (reserved for internal usage ONLY)",
          "label": "Innn",
          "optional": true,
          "tag": "I",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M409: Query object model",
      "url": "https://reprap.org/wiki/G-code#M409:_Query_object_model"
    }
  ],
  "M41": [
    {
      "brief": "",
      "codes": [
        "M41"
      ],
      "id": "RepRap.M41[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M41: Loop",
      "url": "https://reprap.org/wiki/G-code#M41:_Loop"
    }
  ],
  "M410": [
    {
      "brief": "This command does a quick stop of all stepper motors and aborts all moves in the planner. This command is only intended for emergency situations, and due to the instant stop the actual stepper positions may be shifted. Note that if `EMERGENCY_PARSER` is disabled, the response may be delayed while the command buffer is being queued. If a print job is in progress, it will continue, so it is important to suspend the print job before using this command.",
      "codes": [
        "M410"
      ],
      "id": "RepRap.M410[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M410: Quick-Stop",
      "url": "https://reprap.org/wiki/G-code#M410:_Quick-Stop"
    }
  ],
  "M412": [
    {
      "brief": "Enable or disable filament runout detection. When filament sensors are enabled, the firmware responds to a filament runout by running the configured G-code (usually M600 Filament Change). When filament runout detection is disabled, no action will be taken on filament runout.\nUsage: M412 S[on|off]\nIf no 'S' parameter is given, this command reports the current state of filament runout detection.",
      "codes": [
        "M412"
      ],
      "id": "RepRap.M412[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M412: Disable Filament Runout Detection",
      "url": "https://reprap.org/wiki/G-code#M412:_Disable_Filament_Runout_Detection"
    }
  ],
  "M413": [
    {
      "brief": "Enable or disable the Power-loss Recovery feature. When this feature is enabled, the state of the current print job (SD card only) will be saved to a file on the SD card. If the machine crashes or a power outage occurs, the firmware will present an option to Resume the interrupted print job. In Marlin 2.0 the POWER_LOSS_RECOVERY option must be enabled.\nThis feature operates without a power-loss detection circuit by writing to the recovery file periodically (e.g., once per layer), or if a POWER_LOSS_PIN is configured then it will write the recovery info only when a power-loss is detected. The latter option is preferred, since constant writing to the SD card can shorten its life, and the print will be resumed where it was interrupted rather than repeating the last layer. (Future implementations may allow use of the EEPROM or the on-board SD card.)\nUsage: M413 S[on|off]\nIf no 'S' parameter is given, this command reports the current state of Power-loss Recovery.",
      "codes": [
        "M413"
      ],
      "id": "RepRap.M413[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M413: Power-Loss Recovery",
      "url": "https://reprap.org/wiki/G-code#M413:_Power-Loss_Recovery"
    }
  ],
  "M415": [
    {
      "brief": "The host rescue G-code is essential to enabling host software to recover from a lost connection or power loss. With this solution the firmware stores the last received coordinate and current position in EEPROM. Once the host reconnects, the firmware reports this recovery information. From the last-received coordinate the host can determine the last line that was processed. Firmware should move the extruder to a parking position if commands stop arriving during an active print job (with heaters still on). Once the host starts sending new commands the firmware should restore the last position. Host and firmware developers can work together to optimize this solution.\nIf the firmware supports this solution it should announce it with the capability:\nCap:HOST_RESCUE:1",
      "codes": [
        "M415"
      ],
      "id": "RepRap.M415[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M415: Host Rescue",
      "url": "https://reprap.org/wiki/G-code#M415:_Host_Rescue"
    }
  ],
  "M416": [
    {
      "brief": "Host tells firmware that it will loose power. This is the solution in case a connected host has a power loss detection and firmware does not. Firmware should return\nthe message POWERLOSS_DETECTED and do whatever firmware is supposed to do in that case. In combination with host rescue it should store positions, disable heaters, go to park position.",
      "codes": [
        "M416"
      ],
      "id": "RepRap.M416[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M416: Power loss",
      "url": "https://reprap.org/wiki/G-code#M416:_Power_loss"
    }
  ],
  "M42": [
    {
      "brief": "",
      "codes": [
        "M42"
      ],
      "id": "RepRap.M42[0]",
      "parameters": [
        {
          "description": " Pin number",
          "label": "Pnnn",
          "optional": true,
          "tag": "P",
          "values": []
        },
        {
          "description": " Pin value",
          "label": "Snnn",
          "optional": true,
          "tag": "S",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M42: Switch I/O pin",
      "url": "https://reprap.org/wiki/G-code#M42:_Switch_I.2FO_pin"
    }
  ],
  "M420": [
    {
      "brief": "Usage: M420 R[Red PWM (0-255)] E[Green PWM (0-255)] B[Blue PWM (0-255)]",
      "codes": [
        "M420"
      ],
      "id": "RepRap.M420[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M420: Set RGB Colors as PWM (MachineKit)",
      "url": "https://reprap.org/wiki/G-code#M420:_Set_RGB_Colors_as_PWM_.28MachineKit.29"
    },
    {
      "brief": "\nEnable/Disable Bed Leveling (using the current stored grid or mesh).",
      "codes": [
        "M420"
      ],
      "id": "RepRap.M420[1]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M420: Leveling On/Off/Fade (Marlin)",
      "url": "https://reprap.org/wiki/G-code#M420:_Leveling_On.2FOff.2FFade_.28Marlin.29"
    },
    {
      "brief": "Prints mesh bed leveling status and bed profile if activated.",
      "codes": [
        "M420"
      ],
      "id": "RepRap.M420[2]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M420: Mesh bed leveling status",
      "url": "https://reprap.org/wiki/G-code#M420:_Mesh_bed_leveling_status"
    }
  ],
  "M421": [
    {
      "brief": "Set a single Z coordinate in the Mesh, Bilinear or UBL Leveling grid. Requires MESH_BED_LEVELING or AUTO_BED_LEVELING_BILINEAR or AUTO_BED_LEVELING_UBL.\nI & J are the index for the X and Y axis respectively.",
      "codes": [
        "M421"
      ],
      "id": "RepRap.M421[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M421: Set a Mesh Bed Leveling Z coordinate",
      "url": "https://reprap.org/wiki/G-code#M421:_Set_a_Mesh_Bed_Leveling_Z_coordinate"
    }
  ],
  "M422": [
    {
      "brief": "Set a single XY coordinate to be used by G34 for Z Stepper Alignment.",
      "codes": [
        "M422"
      ],
      "id": "RepRap.M422[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M422: Set a G34 Point",
      "url": "https://reprap.org/wiki/G-code#M422:_Set_a_G34_Point"
    }
  ],
  "M423": [
    {
      "brief": "Reset, set, or report X-Axis Twist Compensation data that will be used by subsequent G29 commands to compensate for a twisted X-axis.",
      "codes": [
        "M423"
      ],
      "id": "RepRap.M423[0]",
      "parameters": [
        {
          "description": " Flag to reset the X-twist data to configured defaults.",
          "label": "R",
          "optional": true,
          "tag": "R",
          "values": []
        },
        {
          "description": " Zero-based index into the X-twist data array. (Z is also required)",
          "label": "X[index]",
          "optional": true,
          "tag": "X",
          "values": []
        },
        {
          "description": " An offset value to set. (X is also required)",
          "label": "Z[offset]",
          "optional": true,
          "tag": "Z",
          "values": []
        },
        {
          "description": " Set the starting X position.",
          "label": "A[start]",
          "optional": true,
          "tag": "A",
          "values": []
        },
        {
          "description": " Set the X spacing distance.",
          "label": "I[spacing]",
          "optional": true,
          "tag": "I",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M423: X-Axis Twist Compensation",
      "url": "https://reprap.org/wiki/G-code#M423:_X-Axis_Twist_Compensation"
    }
  ],
  "M424": [
    {
      "brief": "Set or report the global Z offset for the leveling mesh. The command G29 will set this automatically to an average mesh value to allow for \"leveling fade\" with a biased mesh. In Marlin this feature requires the GLOBAL_MESH_Z_OFFSET option.",
      "codes": [
        "M424"
      ],
      "id": "RepRap.M424[0]",
      "parameters": [
        {
          "description": " New global offset value to apply.",
          "label": "Z",
          "optional": true,
          "tag": "Z",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M424: Global Z Offset",
      "url": "https://reprap.org/wiki/G-code#M424:_Global_Z_Offset"
    }
  ],
  "M425": [
    {
      "brief": "",
      "codes": [
        "M425"
      ],
      "id": "RepRap.M425[0]",
      "parameters": [
        {
          "description": " Enable/disable/fade-out backlash correction (0.0 = none to 1.0 = 100%)",
          "label": "Fnnn",
          "optional": true,
          "tag": "F",
          "values": []
        },
        {
          "description": " Distance over which backlash correction is spread (mm)",
          "label": "Snnn",
          "optional": true,
          "tag": "S",
          "values": []
        },
        {
          "description": " Set the backlash distance on X (mm; 0 to disable)",
          "label": "Xnnn",
          "optional": true,
          "tag": "X",
          "values": []
        },
        {
          "description": " Set the backlash distance on Y (mm; 0 to disable)",
          "label": "Ynnn",
          "optional": true,
          "tag": "Y",
          "values": []
        },
        {
          "description": " Set the backlash distance on Z (mm; 0 to disable)",
          "label": "Znnn",
          "optional": true,
          "tag": "Z",
          "values": []
        },
        {
          "description": " Use measured value for backlash on X (if available)",
          "label": "X",
          "optional": true,
          "tag": "X",
          "values": []
        },
        {
          "description": " Use measured value for backlash on Y (if available)",
          "label": "Y",
          "optional": true,
          "tag": "Y",
          "values": []
        },
        {
          "description": " Use measured value for backlash on Z (if available)",
          "label": "Z",
          "optional": true,
          "tag": "Z",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M425: Backlash Correction",
      "url": "https://reprap.org/wiki/G-code#M425:_Backlash_Correction"
    }
  ],
  "M43": [
    {
      "brief": "",
      "codes": [
        "M43"
      ],
      "id": "RepRap.M43[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M43: Stand by on material exhausted",
      "url": "https://reprap.org/wiki/G-code#M43:_Stand_by_on_material_exhausted"
    },
    {
      "brief": "",
      "codes": [
        "M43"
      ],
      "id": "RepRap.M43[1]",
      "parameters": [
        {
          "description": "   Enable / disable background endstop monitoring",
          "label": "En",
          "optional": true,
          "tag": "E",
          "values": []
        },
        {
          "description": " Pin to read or watch. If omitted, read/watch all pins",
          "label": "Pnnn",
          "optional": true,
          "tag": "P",
          "values": []
        },
        {
          "description": "   bool watch pins -reporting changes- until reset, click, or M108",
          "label": "Wn",
          "optional": true,
          "tag": "W",
          "values": []
        },
        {
          "description": "   bool Flag to ignore pin protection",
          "label": "In",
          "optional": true,
          "tag": "I",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M43: Pin report and debug",
      "url": "https://reprap.org/wiki/G-code#M43:_Pin_report_and_debug"
    }
  ],
  "M44": [
    {
      "brief": "In MK4duo you must enable FASTER_GCODE_EXECUTE to get this G-code.",
      "codes": [
        "M44"
      ],
      "id": "RepRap.M44[0]",
      "parameters": [
        {
          "description": " G-code list",
          "label": "In",
          "optional": true,
          "tag": "I",
          "values": []
        },
        {
          "description": " M-code list",
          "label": "Jn",
          "optional": true,
          "tag": "J",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M44: Codes debug - report codes available",
      "url": "https://reprap.org/wiki/G-code#M44:_Codes_debug_-_report_codes_available"
    },
    {
      "brief": "Resets the bed skew and offset calibration on Prusa i3 MK2/s,MK2.5/s,MK3/s.",
      "codes": [
        "M44"
      ],
      "id": "RepRap.M44[1]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M44: Reset the bed skew and offset calibration",
      "url": "https://reprap.org/wiki/G-code#M44:_Reset_the_bed_skew_and_offset_calibration"
    }
  ],
  "M45": [
    {
      "brief": "Runs the xyz calibration on Prusa i3 MK2/s,MK2.5/s,MK3/s.",
      "codes": [
        "M45"
      ],
      "id": "RepRap.M45[0]",
      "parameters": [
        {
          "description": " Verbosity level 1, 10 and 20 (low, mid, high). Only when SUPPORT_VERBOSITY is defined. This parameter is optional. ",
          "label": "Vnn",
          "optional": true,
          "tag": "V",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M45: Bed skew and offset with manual Z up",
      "url": "https://reprap.org/wiki/G-code#M45:_Bed_skew_and_offset_with_manual_Z_up"
    }
  ],
  "M450": [
    {
      "brief": "",
      "codes": [
        "M450"
      ],
      "id": "RepRap.M450[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M450: Report Printer Mode",
      "url": "https://reprap.org/wiki/G-code#M450:_Report_Printer_Mode"
    }
  ],
  "M451": [
    {
      "brief": "",
      "codes": [
        "M451"
      ],
      "id": "RepRap.M451[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M451: Select FFF Printer Mode",
      "url": "https://reprap.org/wiki/G-code#M451:_Select_FFF_Printer_Mode"
    }
  ],
  "M452": [
    {
      "brief": "",
      "codes": [
        "M452"
      ],
      "id": "RepRap.M452[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M452: Select Laser Printer Mode",
      "url": "https://reprap.org/wiki/G-code#M452:_Select_Laser_Printer_Mode"
    }
  ],
  "M453": [
    {
      "brief": "",
      "codes": [
        "M453"
      ],
      "id": "RepRap.M453[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M453: Select CNC Printer Mode",
      "url": "https://reprap.org/wiki/G-code#M453:_Select_CNC_Printer_Mode"
    }
  ],
  "M46": [
    {
      "brief": "Reports the assigned IP address of a Toshiba FlashAir on Prusa i3 MK2/s,MK2.5/s,MK3/s.\nAt this moment it is deactivated.",
      "codes": [
        "M46"
      ],
      "id": "RepRap.M46[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M46: Show the assigned IP address",
      "url": "https://reprap.org/wiki/G-code#M46:_Show_the_assigned_IP_address"
    }
  ],
  "M460": [
    {
      "brief": "",
      "codes": [
        "M460"
      ],
      "id": "RepRap.M460[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M460: Define temperature range for thermistor-controlled fan",
      "url": "https://reprap.org/wiki/G-code#M460:_Define_temperature_range_for_thermistor-controlled_fan"
    }
  ],
  "M47": [
    {
      "brief": "Show end stops dialog on the display on Prusa i3 MK2/s,MK2.5/s,MK3/s.",
      "codes": [
        "M47"
      ],
      "id": "RepRap.M47[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M47: Show end stops dialog on the display",
      "url": "https://reprap.org/wiki/G-code#M47:_Show_end_stops_dialog_on_the_display"
    }
  ],
  "M470": [
    {
      "brief": "",
      "codes": [
        "M470"
      ],
      "id": "RepRap.M470[0]",
      "parameters": [
        {
          "description": " Name of directory to create",
          "label": "P\"name\"",
          "optional": true,
          "tag": "P",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M470: Create Directory on SD-Card",
      "url": "https://reprap.org/wiki/G-code#M470:_Create_Directory_on_SD-Card"
    }
  ],
  "M471": [
    {
      "brief": "",
      "codes": [
        "M471"
      ],
      "id": "RepRap.M471[0]",
      "parameters": [
        {
          "description": " Name of existing file/directory",
          "label": "S\"name\"",
          "optional": true,
          "tag": "S",
          "values": []
        },
        {
          "description": " New name of file/directory",
          "label": "T\"name\"",
          "optional": true,
          "tag": "T",
          "values": []
        },
        {
          "description": " Setting this to 1 will delete an existing file that matches the T parameter value",
          "label": "Dnnn",
          "optional": true,
          "tag": "D",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M471: Rename File/Directory on SD-Card",
      "url": "https://reprap.org/wiki/G-code#M471:_Rename_File.2FDirectory_on_SD-Card"
    }
  ],
  "M472": [
    {
      "brief": "",
      "codes": [
        "M472"
      ],
      "id": "RepRap.M472[0]",
      "parameters": [
        {
          "description": " Name of file/directory to delete",
          "label": "P\"name\"",
          "optional": true,
          "tag": "P",
          "values": []
        },
        {
          "description": " (optional) R1 = recursive delete",
          "label": "Rn",
          "optional": true,
          "tag": "R",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M472: Delete File/Directory on SD-Card",
      "url": "https://reprap.org/wiki/G-code#M472:_Delete_File.2FDirectory_on_SD-Card"
    }
  ],
  "M48": [
    {
      "brief": "",
      "codes": [
        "M48"
      ],
      "id": "RepRap.M48[0]",
      "parameters": [
        {
          "description": " number of points",
          "label": "Pnnn",
          "optional": true,
          "tag": "P",
          "values": []
        },
        {
          "description": " position on the X axis",
          "label": "Xnnn",
          "optional": true,
          "tag": "X",
          "values": []
        },
        {
          "description": " position on the Y axis",
          "label": "Ynnn",
          "optional": true,
          "tag": "Y",
          "values": []
        },
        {
          "description": " verbosity",
          "label": "Vnnn",
          "optional": true,
          "tag": "V",
          "values": []
        },
        {
          "description": " engage",
          "label": "E",
          "optional": true,
          "tag": "E",
          "values": []
        },
        {
          "description": " legs of travel",
          "label": "Lnnn",
          "optional": true,
          "tag": "L",
          "values": []
        },
        {
          "description": " schizoid",
          "label": "S",
          "optional": true,
          "tag": "S",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M48: Measure Z-Probe repeatability",
      "url": "https://reprap.org/wiki/G-code#M48:_Measure_Z-Probe_repeatability"
    }
  ],
  "M486": [
    {
      "brief": "The M486 G-code provides an interface to identify objects on the print bed and cancel them. Basic usage: Use M486 T to tell the firmware how many objects there are, so it can provide an LCD interface. (Otherwise the firmware counts them up in the first layer.) In every layer of your G-code, you must preface each object's layer slice with M486 S[index] to indicate which object is being printed. The index should be zero-based. To cancel the first object, use M486 P0; to cancel the 5th object use M486 P4; and so on. The \"current\" object is canceled with M486 C.\nG-codes associated with the canceled objects are no longer printed. Firmware supports this feature by ignoring G0-G3/G5 moves in XYZ while updating F and keeping the E coordinate up-to-date without extruding.\nSlicers should number purge towers and other global features with a negative index (or other flag) to distinguish them from regular print objects, since it is important to preserve color changes, purge towers, and brims.\nHost software (such as OctoPrint) may be able to cancel individual objects through a plugin, and in this case they should not use M486 P to cancel objects (although doing so should cause no harm).",
      "codes": [
        "M486"
      ],
      "id": "RepRap.M486[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M486: Cancel Object",
      "url": "https://reprap.org/wiki/G-code#M486:_Cancel_Object"
    }
  ],
  "M49": [
    {
      "brief": "",
      "codes": [
        "M49"
      ],
      "id": "RepRap.M49[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M49: Set G26 debug flag",
      "url": "https://reprap.org/wiki/G-code#M49:_Set_G26_debug_flag"
    }
  ],
  "M493": [
    {
      "brief": "Use M493 to enable/disable and set parameters for Fixed-Time Motion Control (by Ulendo). Requires the FT_MOTION feature to be enabled. Fixed-Time Motion Control supersedes normal motion control when enabled, and can only be applied to Cartesian and Core motion systems. This is likely to change in future versions. This motion system implements its own Linear (Pressure) Advance and Input Shaping, but does not include proprietary Fast B-Spline (FBS) acceleration. Due to its overhead and memory requirements (around 11 kilobytes), it requires a fast board with plenty of RAM.",
      "codes": [
        "M493"
      ],
      "id": "RepRap.M493[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M493: Fixed-Time Motion Control",
      "url": "https://reprap.org/wiki/G-code#M493:_Fixed-Time_Motion_Control"
    }
  ],
  "M494": [
    {
      "brief": "Use M494 to set Trajectory and Axis Smoothing for Fixed-Time Motion Control.",
      "codes": [
        "M494"
      ],
      "id": "RepRap.M494[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M494: Fixed-Time Motion Trajectory",
      "url": "https://reprap.org/wiki/G-code#M494:_Fixed-Time_Motion_Trajectory"
    }
  ],
  "M5": [
    {
      "brief": "",
      "codes": [
        "M5"
      ],
      "id": "RepRap.M5[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M5: Spindle Off (CNC specific)",
      "url": "https://reprap.org/wiki/G-code#M5:_Spindle_Off_.28CNC_specific.29"
    }
  ],
  "M500": [
    {
      "brief": "",
      "codes": [
        "M500"
      ],
      "id": "RepRap.M500[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M500: Store parameters in non-volatile storage",
      "url": "https://reprap.org/wiki/G-code#M500:_Store_parameters_in_non-volatile_storage"
    }
  ],
  "M501": [
    {
      "brief": "",
      "codes": [
        "M501"
      ],
      "id": "RepRap.M501[0]",
      "parameters": [
        {
          "description": " Enable auto-save (only RepRapFirmware)",
          "label": "Snnn",
          "optional": true,
          "tag": "S",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M501: Read parameters from EEPROM",
      "url": "https://reprap.org/wiki/G-code#M501:_Read_parameters_from_EEPROM"
    }
  ],
  "M502": [
    {
      "brief": "",
      "codes": [
        "M502"
      ],
      "id": "RepRap.M502[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M502: Restore Default Settings",
      "url": "https://reprap.org/wiki/G-code#M502:_Restore_Default_Settings"
    }
  ],
  "M503": [
    {
      "brief": "",
      "codes": [
        "M503"
      ],
      "id": "RepRap.M503[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M503: Report Current Settings",
      "url": "https://reprap.org/wiki/G-code#M503:_Report_Current_Settings"
    }
  ],
  "M504": [
    {
      "brief": "",
      "codes": [
        "M504"
      ],
      "id": "RepRap.M504[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M504: Validate EEPROM",
      "url": "https://reprap.org/wiki/G-code#M504:_Validate_EEPROM"
    }
  ],
  "M505": [
    {
      "brief": "This command erase all EEPROM and reset the board.",
      "codes": [
        "M505"
      ],
      "id": "RepRap.M505[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M505: Clear EEPROM and RESET Printer",
      "url": "https://reprap.org/wiki/G-code#M505:_Clear_EEPROM_and_RESET_Printer"
    },
    {
      "brief": "",
      "codes": [
        "M505"
      ],
      "id": "RepRap.M505[1]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M505: Set configuration file folder",
      "url": "https://reprap.org/wiki/G-code#M505:_Set_configuration_file_folder"
    },
    {
      "brief": "Use M505 varname value to directly set and store a named variable and value to EEPROM. The variable name can be up to 31 characters in length and the value can be up to 63 characters. Be careful with this G-code because a larger name or value can cause some versions of Buddy firmware to crash.",
      "codes": [
        "M505"
      ],
      "id": "RepRap.M505[2]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M505: Set a named EEPROM value",
      "url": "https://reprap.org/wiki/G-code#M505:_Set_a_named_EEPROM_value"
    }
  ],
  "M509": [
    {
      "brief": "Resets the language to English.\nOnly on Original Prusa i3 MK2.5/s and MK3/s with multiple languages.",
      "codes": [
        "M509"
      ],
      "id": "RepRap.M509[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M509: Force language selection",
      "url": "https://reprap.org/wiki/G-code#M509:_Force_language_selection"
    }
  ],
  "M510": [
    {
      "brief": "Lock the machine. When the machine is locked a passcode is required to unlock it. Use M511 P with your passcode to unlock the machine. In Marlin this feature is enabled with the PASSWORD_FEATURE option.\nIn Druid, this feature is always enabled.",
      "codes": [
        "M510"
      ],
      "id": "RepRap.M510[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M510: Lock Machine",
      "url": "https://reprap.org/wiki/G-code#M510:_Lock_Machine"
    }
  ],
  "M511": [
    {
      "brief": "Check the given passcode and unlock the machine if it is correct. Otherwise, delay for a period of time before allowing another attempt. In Marlin this feature is enabled with the PASSWORD_FEATURE option.",
      "codes": [
        "M511"
      ],
      "id": "RepRap.M511[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M511: Unlock Machine with Passcode",
      "url": "https://reprap.org/wiki/G-code#M511:_Unlock_Machine_with_Passcode"
    }
  ],
  "M512": [
    {
      "brief": "Check the given passcode (P) and if it is correct clear the passcode. If S is given, set a new passcode. In Marlin this feature is enabled with the PASSWORD_CHANGE_GCODE option.",
      "codes": [
        "M512"
      ],
      "id": "RepRap.M512[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M512: Set Passcode",
      "url": "https://reprap.org/wiki/G-code#M512:_Set_Passcode"
    }
  ],
  "M513": [
    {
      "brief": "",
      "codes": [
        "M513"
      ],
      "id": "RepRap.M513[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M513: Remove Password",
      "url": "https://reprap.org/wiki/G-code#M513:_Remove_Password"
    }
  ],
  "M524": [
    {
      "brief": "",
      "codes": [
        "M524"
      ],
      "id": "RepRap.M524[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M524: Abort SD Printing",
      "url": "https://reprap.org/wiki/G-code#M524:_Abort_SD_Printing"
    }
  ],
  "M530": [
    {
      "brief": "",
      "codes": [
        "M530"
      ],
      "id": "RepRap.M530[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M530: Enable printing mode",
      "url": "https://reprap.org/wiki/G-code#M530:_Enable_printing_mode"
    }
  ],
  "M531": [
    {
      "brief": "",
      "codes": [
        "M531"
      ],
      "id": "RepRap.M531[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M531: Set print name",
      "url": "https://reprap.org/wiki/G-code#M531:_Set_print_name"
    }
  ],
  "M532": [
    {
      "brief": "",
      "codes": [
        "M532"
      ],
      "id": "RepRap.M532[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M532: Set print progress",
      "url": "https://reprap.org/wiki/G-code#M532:_Set_print_progress"
    }
  ],
  "M540": [
    {
      "brief": "",
      "codes": [
        "M540"
      ],
      "id": "RepRap.M540[0]",
      "parameters": [
        {
          "description": " The MAC address",
          "label": "Pnnn",
          "optional": true,
          "tag": "P",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M540: Set MAC address",
      "url": "https://reprap.org/wiki/G-code#M540:_Set_MAC_address"
    }
  ],
  "M540 in Marlin/Druid/MK4duo": [
    {
      "brief": "",
      "codes": [
        "M540 in Marlin/Druid/MK4duo"
      ],
      "id": "RepRap.M540 in Marlin/Druid/MK4duo[0]",
      "parameters": [
        {
          "description": " state, S1=enable, S0=disable",
          "label": "Snnn",
          "optional": true,
          "tag": "S",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M540 in Marlin/Druid/MK4duo: Enable/Disable \"Stop SD Print on Endstop Hit\"",
      "url": "https://reprap.org/wiki/G-code#M540_in_Marlin.2FDruid.2FMK4duo:_Enable.2FDisable_.22Stop_SD_Print_on_Endstop_Hit.22"
    }
  ],
  "M544": [
    {
      "brief": "",
      "codes": [
        "M544"
      ],
      "id": "RepRap.M544[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M544: Gcode Parser Options",
      "url": "https://reprap.org/wiki/G-code#M544:_Gcode_Parser_Options"
    }
  ],
  "M550": [
    {
      "brief": "",
      "codes": [
        "M550"
      ],
      "id": "RepRap.M550[0]",
      "parameters": [
        {
          "description": " Machine name",
          "label": "Pnnn",
          "optional": true,
          "tag": "P",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M550: Set Name",
      "url": "https://reprap.org/wiki/G-code#M550:_Set_Name"
    }
  ],
  "M551": [
    {
      "brief": "",
      "codes": [
        "M551"
      ],
      "id": "RepRap.M551[0]",
      "parameters": [
        {
          "description": " Password",
          "label": "Pnnn",
          "optional": true,
          "tag": "P",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M551: Set Password",
      "url": "https://reprap.org/wiki/G-code#M551:_Set_Password"
    }
  ],
  "M552": [
    {
      "brief": "",
      "codes": [
        "M552"
      ],
      "id": "RepRap.M552[0]",
      "parameters": [
        {
          "description": " (Optional) Number of the network interface to manage (defaults to 0)",
          "label": "Innn",
          "optional": true,
          "tag": "I",
          "values": []
        },
        {
          "description": " IP address, 0.0.0.0 means acquire an IP address using DHCP",
          "label": "Pnnn",
          "optional": true,
          "tag": "P",
          "values": []
        },
        {
          "description": " (optional) -1 = reset network interface, 0 = disable networking, 1 = enable networking as a client, 2 = enable networking as an access point (WiFi-enabled electronics only)",
          "label": "Snnn",
          "optional": true,
          "tag": "S",
          "values": []
        },
        {
          "description": " (optional, RepRapFirmware 3.7 and later only, only together with S) 1 = enable TLS support, 0 = no TLS (default), -1 = delete the stored TLS certificate and key, then start without TLS. On Ethernet the certificate and key are loaded from /sys/server.crt and /sys/server.key on the SD card. On WiFi they are imported into the flash of an ESP32-based WiFi module running WiFi firmware 2.4.0 or later. The setting is not remembered, so any M552 S1 without T1 starts the interface without TLS. M552 T1 only enables TLS support, use M586 ... T1 to enable the secure protocols. If a WiFi interface was started without T1 while a secure protocol was already enabled with M586 ... T1, send M552 S0 before M552 T1 S1. Otherwise the secure protocols stay unreachable although M586 reports them as enabled.",
          "label": "Tn",
          "optional": true,
          "tag": "T",
          "values": []
        },
        {
          "description": " (optional, RepRapFirmware 1.17 and earlier only) HTTP port, default 80",
          "label": "Rnnn",
          "optional": true,
          "tag": "R",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M552: Set IP address, enable/disable network interface",
      "url": "https://reprap.org/wiki/G-code#M552:_Set_IP_address.2C_enable.2Fdisable_network_interface"
    }
  ],
  "M553": [
    {
      "brief": "",
      "codes": [
        "M553"
      ],
      "id": "RepRap.M553[0]",
      "parameters": [
        {
          "description": " (Optional) Number of the network interface to manage (defaults to 0)",
          "label": "Innn",
          "optional": true,
          "tag": "I",
          "values": []
        },
        {
          "description": " Net mask",
          "label": "Pnnn",
          "optional": true,
          "tag": "P",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M553: Set Netmask",
      "url": "https://reprap.org/wiki/G-code#M553:_Set_Netmask"
    }
  ],
  "M554": [
    {
      "brief": "",
      "codes": [
        "M554"
      ],
      "id": "RepRap.M554[0]",
      "parameters": [
        {
          "description": " (Optional) Number of the network interface to manage (defaults to 0)",
          "label": "Innn",
          "optional": true,
          "tag": "I",
          "values": []
        },
        {
          "description": " Gateway",
          "label": "Pnnn",
          "optional": true,
          "tag": "P",
          "values": []
        },
        {
          "description": " (Optional) DNS server (only supported by DSF 3.3 with DuetPi system config plugin)",
          "label": "Snnn",
          "optional": true,
          "tag": "S",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M554: Set Gateway and/or DNS server",
      "url": "https://reprap.org/wiki/G-code#M554:_Set_Gateway_and.2For_DNS_server"
    }
  ],
  "M555": [
    {
      "brief": "",
      "codes": [
        "M555"
      ],
      "id": "RepRap.M555[0]",
      "parameters": [
        {
          "description": " Emulation type",
          "label": "Pnnn",
          "optional": true,
          "tag": "P",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M555: Set compatibility",
      "url": "https://reprap.org/wiki/G-code#M555:_Set_compatibility"
    },
    {
      "brief": "",
      "codes": [
        "M555"
      ],
      "id": "RepRap.M555[1]",
      "parameters": [
        {
          "description": " Minimum X coordinate",
          "label": "Xnnn",
          "optional": true,
          "tag": "X",
          "values": []
        },
        {
          "description": " Minimum Y coordinate of model",
          "label": "Ynnn",
          "optional": true,
          "tag": "Y",
          "values": []
        },
        {
          "description": " X size of model (max - min X coordinate)",
          "label": "Wnnn",
          "optional": true,
          "tag": "W",
          "values": []
        },
        {
          "description": " Y size of model (max - min Y coordinate)",
          "label": "Hnnn",
          "optional": true,
          "tag": "H",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M555: Set Bounding Box",
      "url": "https://reprap.org/wiki/G-code#M555:_Set_Bounding_Box"
    }
  ],
  "M556": [
    {
      "brief": "",
      "codes": [
        "M556"
      ],
      "id": "RepRap.M556[0]",
      "parameters": [
        {
          "description": " Height of the measured distances",
          "label": "Snnn",
          "optional": true,
          "tag": "S",
          "values": []
        },
        {
          "description": " Deviation in X direction",
          "label": "Xnnn",
          "optional": true,
          "tag": "X",
          "values": []
        },
        {
          "description": " Deviation in Y direction",
          "label": "Ynnn",
          "optional": true,
          "tag": "Y",
          "values": []
        },
        {
          "description": " Deviation in Z direction",
          "label": "Znnn",
          "optional": true,
          "tag": "Z",
          "values": []
        },
        {
          "description": " Apply XY compensation to Y axis instead of X (defaults to 0, requires RRF 3.2-b4 or newer)",
          "label": "Pnnn",
          "optional": true,
          "tag": "P",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M556: Axis compensation",
      "url": "https://reprap.org/wiki/G-code#M556:_Axis_compensation"
    },
    {
      "brief": "",
      "codes": [
        "M556"
      ],
      "id": "RepRap.M556[1]",
      "parameters": [
        {
          "description": " Set bedlet based on X coordinate",
          "label": "Xnnn",
          "optional": true,
          "tag": "X",
          "values": []
        },
        {
          "description": " Set bedlet based on Y coordinate",
          "label": "Ynnn",
          "optional": true,
          "tag": "Y",
          "values": []
        },
        {
          "description": " Set bedlet based on it's index",
          "label": "Innn",
          "optional": true,
          "tag": "I",
          "values": []
        },
        {
          "description": " Activate bedlet",
          "label": "A",
          "optional": true,
          "tag": "A",
          "values": []
        },
        {
          "description": " Deactivate bedlet",
          "label": "D",
          "optional": true,
          "tag": "D",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M556: Override modular bedlet active",
      "url": "https://reprap.org/wiki/G-code#M556:_Override_modular_bedlet_active"
    }
  ],
  "M557": [
    {
      "brief": "",
      "codes": [
        "M557"
      ],
      "id": "RepRap.M557[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M557: Set Z probe point or define probing grid",
      "url": "https://reprap.org/wiki/G-code#M557:_Set_Z_probe_point_or_define_probing_grid"
    },
    {
      "brief": "",
      "codes": [
        "M557"
      ],
      "id": "RepRap.M557[1]",
      "parameters": [
        {
          "description": " Set gradient cutoff",
          "label": "Cnnn",
          "optional": true,
          "tag": "C",
          "values": []
        },
        {
          "description": " Set gradient exponent",
          "label": "Ennn",
          "optional": true,
          "tag": "E",
          "values": []
        },
        {
          "description": " Expand to sides",
          "label": "S",
          "optional": true,
          "tag": "S",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M557: Set modular bed",
      "url": "https://reprap.org/wiki/G-code#M557:_Set_modular_bed"
    }
  ],
  "M558": [
    {
      "brief": "",
      "codes": [
        "M558"
      ],
      "id": "RepRap.M558[0]",
      "parameters": [
        {
          "description": " Z probe number (optional, default 0)",
          "label": "Knn",
          "optional": true,
          "tag": "K",
          "values": []
        },
        {
          "description": " Z probe type",
          "label": "Pnnn",
          "optional": true,
          "tag": "P",
          "values": []
        },
        {
          "description": " Feed rate (i.e. probing speed, mm/min)",
          "label": "Fnnn",
          "optional": true,
          "tag": "F",
          "values": []
        },
        {
          "description": " Dive height (mm)",
          "label": "Hnnn",
          "optional": true,
          "tag": "H",
          "values": []
        },
        {
          "description": " Invert (I1) or do not invert (I0) the Z probe reading (RepRapFirmware 1.16 and later)",
          "label": "Innn",
          "optional": true,
          "tag": "I",
          "values": []
        },
        {
          "description": " Z probe recovery time after triggering, default zero (seconds) (RepRapFirmware 1.17 and later)",
          "label": "Rnnn",
          "optional": true,
          "tag": "R",
          "values": []
        },
        {
          "description": " Travel speed to and between probe points (mm/min)",
          "label": "Tnnn",
          "optional": true,
          "tag": "T",
          "values": []
        },
        {
          "description": " Maximum number of times to probe each point, default 1 (RepRapFirmware 1.21 and later)",
          "label": "Annn",
          "optional": true,
          "tag": "A",
          "values": []
        },
        {
          "description": " Tolerance when probing multiple times, default 0.03 (RepRapFirmware 1.21 and later)",
          "label": "Snnn",
          "optional": true,
          "tag": "S",
          "values": []
        },
        {
          "description": " B1 turns off all heaters during probing moves and during the probe recovery time (RepRapFirmware 1.21 and later)",
          "label": "Bn",
          "optional": true,
          "tag": "B",
          "values": []
        },
        {
          "description": " Load cell scale in grams per count, mandatory for probe type 12 and not permitted for other types. Use a negative value if the raw reading falls as the force on the cell increases (RepRapFirmware 3.7 and later only)",
          "label": "Vnnn",
          "optional": true,
          "tag": "V",
          "values": []
        },
        {
          "description": " Safe window for the load cell preload in grams, probe type 12 only. Probing is refused if the preload measured when the load cell is tared at the start of a probing move is outside this window, for example because no tool is locked. Two equal values (e.g. U0:0) disable the check (RepRapFirmware 3.7 and later only)",
          "label": "Ulll:hhh",
          "optional": true,
          "tag": "U",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M558: Set Z probe type",
      "url": "https://reprap.org/wiki/G-code#M558:_Set_Z_probe_type"
    }
  ],
  "M558.1": [
    {
      "brief": "",
      "codes": [
        "M558.1"
      ],
      "id": "RepRap.M558.1[0]",
      "parameters": [
        {
          "description": " Z probe number (optional, default 0)",
          "label": "Knn",
          "optional": true,
          "tag": "K",
          "values": []
        },
        {
          "description": " Height to scan above and below the trigger height, in mm",
          "label": "Sn.n",
          "optional": true,
          "tag": "S",
          "values": []
        },
        {
          "description": " (optional) Linear coefficient of the output, in mm per count",
          "label": "Ann.n",
          "optional": true,
          "tag": "A",
          "values": []
        },
        {
          "description": " (optional, ignored unless A parameter is also present, default 0.0) Quadratic coefficient of the output, in mm^2 per count",
          "label": "Bnn.n",
          "optional": true,
          "tag": "B",
          "values": []
        },
        {
          "description": " (optional, ignored unless A parameter is also present, default 0.0) Cubic coefficient of the output, in mm^3 per count",
          "label": "Cnn.n",
          "optional": true,
          "tag": "C",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M558.1: Calibrate height vs. reading for analog Z probe",
      "url": "https://reprap.org/wiki/G-code#M558.1:_Calibrate_height_vs._reading_for_analog_Z_probe"
    }
  ],
  "M558.2": [
    {
      "brief": "",
      "codes": [
        "M558.2"
      ],
      "id": "RepRap.M558.2[0]",
      "parameters": [
        {
          "description": " Z probe number (optional, default 0)",
          "label": "Knn",
          "optional": true,
          "tag": "K",
          "values": []
        },
        {
          "description": " Drive level to set, or -1 to determine automatically. For LDC1612-based probes, when setting the current this should be in the range 0 to 31.",
          "label": "Sn.n",
          "optional": true,
          "tag": "S",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M558.2: Set, report or calibrate drive current for analog Z probe",
      "url": "https://reprap.org/wiki/G-code#M558.2:_Set.2C_report_or_calibrate_drive_current_for_analog_Z_probe"
    }
  ],
  "M558.3": [
    {
      "brief": "",
      "codes": [
        "M558.3"
      ],
      "id": "RepRap.M558.3[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M558.3: Set touch mode parameters for analog Z probe",
      "url": "https://reprap.org/wiki/G-code#M558.3:_Set_touch_mode_parameters_for_analog_Z_probe"
    }
  ],
  "M558.4": [
    {
      "brief": "",
      "codes": [
        "M558.4"
      ],
      "id": "RepRap.M558.4[0]",
      "parameters": [
        {
          "description": " Z probe number (optional, default 0)",
          "label": "Knn",
          "optional": true,
          "tag": "K",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M558.4: Tare load cell probe",
      "url": "https://reprap.org/wiki/G-code#M558.4:_Tare_load_cell_probe"
    }
  ],
  "M559": [
    {
      "brief": "",
      "codes": [
        "M559"
      ],
      "id": "RepRap.M559[0]",
      "parameters": [
        {
          "description": " File name to upload to. A name without a path is stored in the /sys folder. Quotation marks are mandatory in RepRapFirmware 3.2 and later",
          "label": "P\"filename\"",
          "optional": true,
          "tag": "P",
          "values": []
        },
        {
          "description": " File size in bytes (optional). If it is not present or zero, the transfer is terminated by a special string, see below",
          "label": "Snnn",
          "optional": true,
          "tag": "S",
          "values": []
        },
        {
          "description": " CRC-32 of the file (optional), as a decimal number or as a hex number in curly brackets, e.g. C{0x9abcdef0}. This is the checksum that M38 reports. If it is not present or zero, the file is not checked",
          "label": "Cnnn",
          "optional": true,
          "tag": "C",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M559: Upload configuration file",
      "url": "https://reprap.org/wiki/G-code#M559:_Upload_configuration_file"
    }
  ],
  "M560": [
    {
      "brief": "",
      "codes": [
        "M560"
      ],
      "id": "RepRap.M560[0]",
      "parameters": [
        {
          "description": " File name to upload to. A name without a path is stored in the /www folder",
          "label": "P\"filename\"",
          "optional": true,
          "tag": "P",
          "values": []
        },
        {
          "description": " File size in bytes (optional). If it is not present or zero, the transfer is terminated by a special string, see below",
          "label": "Snnn",
          "optional": true,
          "tag": "S",
          "values": []
        },
        {
          "description": " CRC-32 of the file (optional), as a decimal number or as a hex number in curly brackets, see M559",
          "label": "Cnnn",
          "optional": true,
          "tag": "C",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M560: Upload web page file",
      "url": "https://reprap.org/wiki/G-code#M560:_Upload_web_page_file"
    }
  ],
  "M561": [
    {
      "brief": "",
      "codes": [
        "M561"
      ],
      "id": "RepRap.M561[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M561: Set Identity Transform",
      "url": "https://reprap.org/wiki/G-code#M561:_Set_Identity_Transform"
    }
  ],
  "M562": [
    {
      "brief": "",
      "codes": [
        "M562"
      ],
      "id": "RepRap.M562[0]",
      "parameters": [
        {
          "description": " Heater number",
          "label": "Pnnn",
          "optional": true,
          "tag": "P",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M562: Reset temperature fault",
      "url": "https://reprap.org/wiki/G-code#M562:_Reset_temperature_fault"
    }
  ],
  "M563": [
    {
      "brief": "",
      "codes": [
        "M563"
      ],
      "id": "RepRap.M563[0]",
      "parameters": [
        {
          "description": " Tool number",
          "label": "Pnnn",
          "optional": true,
          "tag": "P",
          "values": []
        },
        {
          "description": " Tool name (optional)",
          "label": "S\"name\"",
          "optional": true,
          "tag": "S",
          "values": []
        },
        {
          "description": " Extruder drive(s)",
          "label": "Dnnn",
          "optional": true,
          "tag": "D",
          "values": []
        },
        {
          "description": " Heater(s)",
          "label": "Hnnn",
          "optional": true,
          "tag": "H",
          "values": []
        },
        {
          "description": " Fan(s) to map the print cooling fan to (RepRapFirmware 1.16 and later)",
          "label": "Fnnn",
          "optional": true,
          "tag": "F",
          "values": []
        },
        {
          "description": " Axis or axes to map X movement to (RepRapFirmware 1.16 and later)",
          "label": "Xnnn",
          "optional": true,
          "tag": "X",
          "values": []
        },
        {
          "description": " Axis or axes to map Y movement to",
          "label": "Ynnn",
          "optional": true,
          "tag": "Y",
          "values": []
        },
        {
          "description": " Drive to use for filament mapping. By default RRF will use the first and only extruder drive if this parameter is not specified (supported by RRF >= 2.02)",
          "label": "Lnnn",
          "optional": true,
          "tag": "L",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M563: Define or remove a tool",
      "url": "https://reprap.org/wiki/G-code#M563:_Define_or_remove_a_tool"
    }
  ],
  "M564": [
    {
      "brief": "",
      "codes": [
        "M564"
      ],
      "id": "RepRap.M564[0]",
      "parameters": [
        {
          "description": " H1 = forbid movement of axes that have not been homed, H0 = allow movement of axes that have not been homed (RepRapFirmware 1.21 and later)",
          "label": "Hnnn",
          "optional": true,
          "tag": "H",
          "values": []
        },
        {
          "description": " S1 = limit movement within axis boundaries, S0 = allow movement outside boundaries",
          "label": "Snnn",
          "optional": true,
          "tag": "S",
          "values": []
        },
        {
          "description": " R1 = clamp relative moves that exceed the axis boundaries to those boundaries (default), R0 = throw an error instead (RepRapFirmware 3.7 and later only)",
          "label": "Rnnn",
          "optional": true,
          "tag": "R",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M564: Limit axes",
      "url": "https://reprap.org/wiki/G-code#M564:_Limit_axes"
    }
  ],
  "M565": [
    {
      "brief": "",
      "codes": [
        "M565"
      ],
      "id": "RepRap.M565[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M565: Set Z probe offset",
      "url": "https://reprap.org/wiki/G-code#M565:_Set_Z_probe_offset"
    }
  ],
  "M566": [
    {
      "brief": "",
      "codes": [
        "M566"
      ],
      "id": "RepRap.M566[0]",
      "parameters": [
        {
          "description": " Maximum instantaneous speed change of the X axis (mm/min)",
          "label": "Xnnn",
          "optional": true,
          "tag": "X",
          "values": []
        },
        {
          "description": " Maximum instantaneous speed change of the Y axis",
          "label": "Ynnn",
          "optional": true,
          "tag": "Y",
          "values": []
        },
        {
          "description": " Maximum instantaneous speed change of the Z axis",
          "label": "Znnn",
          "optional": true,
          "tag": "Z",
          "values": []
        },
        {
          "description": " Maximum instantaneous speed change of the extruder drives",
          "label": "Ennn",
          "optional": true,
          "tag": "E",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M566: Set allowable instantaneous speed change",
      "url": "https://reprap.org/wiki/G-code#M566:_Set_allowable_instantaneous_speed_change"
    }
  ],
  "M567": [
    {
      "brief": "",
      "codes": [
        "M567"
      ],
      "id": "RepRap.M567[0]",
      "parameters": [
        {
          "description": " Tool number",
          "label": "Pnnn",
          "optional": true,
          "tag": "P",
          "values": []
        },
        {
          "description": " Mix ratios",
          "label": "Ennn",
          "optional": true,
          "tag": "E",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M567: Set tool mix ratios",
      "url": "https://reprap.org/wiki/G-code#M567:_Set_tool_mix_ratios"
    }
  ],
  "M568": [
    {
      "brief": "",
      "codes": [
        "M568"
      ],
      "id": "RepRap.M568[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M568: Tool settings",
      "url": "https://reprap.org/wiki/G-code#M568:_Tool_settings"
    },
    {
      "brief": "This command is obsolete. When using a tool defined as a mixing extruder, RepRapFirmware applies the mix ratio defined by M567 whenever only one E parameter is provided in G1 commands. When multiple colon-separated E values are provided in the G1 command, they will be used as the individual amounts to extrude.",
      "codes": [
        "M568"
      ],
      "id": "RepRap.M568[1]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M568: Turn off/on tool mix ratios (obsolete meaning in old RepRapFirmware versions)",
      "url": "https://reprap.org/wiki/G-code#M568:_Turn_off.2Fon_tool_mix_ratios_.28obsolete_meaning_in_old_RepRapFirmware_versions.29"
    }
  ],
  "M569": [
    {
      "brief": "",
      "codes": [
        "M569"
      ],
      "id": "RepRap.M569[0]",
      "parameters": [
        {
          "description": " Motor driver number",
          "label": "Pnn",
          "optional": true,
          "tag": "P",
          "values": []
        },
        {
          "description": " Direction of movement of the motor(s) attached to this driver: 0 = backwards, 1 = forwards (default 1)",
          "label": "Sn",
          "optional": true,
          "tag": "S",
          "values": []
        },
        {
          "description": " Driver enable polarity: 0 = active low, 1 = active high (default 0)",
          "label": "Rn",
          "optional": true,
          "tag": "R",
          "values": []
        },
        {
          "description": " Minimum driver step pulse width and interval in microseconds (RepRapFirmware 1.14 and later)",
          "label": "Tnn",
          "optional": true,
          "tag": "T",
          "values": []
        },
        {
          "description": " Minimum driver step pulse width, step pulse interval, direction-to-step setup time and step-to-direction hold time, in microseconds (RepRapFirmware 1.21 and later)",
          "label": "Taa:bb:cc:dd",
          "optional": true,
          "tag": "T",
          "values": []
        },
        {
          "description": " Stepper driver mode (RepRapFirmware 2.0 and later): 0=constant off time, 1=random off time, 2=spread cycle, 3=stealthChop, 4=closed loop",
          "label": "Dnn",
          "optional": true,
          "tag": "D",
          "values": []
        },
        {
          "description": " (firmware 2.02 and later) Off-time in the chopper control register, 1 to 15",
          "label": "Fnn",
          "optional": true,
          "tag": "F",
          "values": []
        },
        {
          "description": " (firmware 2.02 and later) Blanking time (tbl) in the chopper control register, 0 to 3. See the TMC driver datasheet.",
          "label": "Bnn",
          "optional": true,
          "tag": "B",
          "values": []
        },
        {
          "description": " or Yaa:bb:cc (firmware 2.02 and later) Hysteresis start, end and decrement values in the chopper control register. See the TMC driver datasheet for the meaning.",
          "label": "Yaa:bb",
          "optional": true,
          "tag": "Y",
          "values": []
        },
        {
          "description": " Custom chopper control register value (RepRapFirmware 2.0 and later). Do not change this value without having a good understanding of the stepper driver driver chip!",
          "label": "Cnnn",
          "optional": true,
          "tag": "C",
          "values": []
        },
        {
          "description": " (firmware 2.02 and later) t_high parameter for those stepper driver chips that support it (e.g. TMC2208, 2224). Send M569 P# (where # is the driver number) with no additional parameters to see how this translates into mm/sec. See also the V parameter.",
          "label": "Hnn",
          "optional": true,
          "tag": "H",
          "values": []
        },
        {
          "description": " (firmware 2.02 and later) tpwmthrs parameter for those stepper driver chips that support it (e.g. TMC2208, 2224). This is the interval in clock cycles between 1/256 microsteps below which the drivers will switch from stealthChop to to spreadCycle mode. Only applies when the driver is configured in stealthChop mode. Typical value are from 100 (high speed) to 4000 (low speed). Send M569 P# (where # is the driver number) with no additional parameters to see how this translates into axis speed in mm/sec.",
          "label": "Vnnn",
          "optional": true,
          "tag": "V",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M569: Stepper driver control",
      "url": "https://reprap.org/wiki/G-code#M569:_Stepper_driver_control"
    }
  ],
  "M569.1": [
    {
      "brief": "",
      "codes": [
        "M569.1"
      ],
      "id": "RepRap.M569.1[0]",
      "parameters": [
        {
          "description": " or Pn.n Motor driver number, or board address and driver number",
          "label": "Pn",
          "optional": true,
          "tag": "P",
          "values": []
        },
        {
          "description": " Encoder type: 0=none (default), 1=linear quadrature encoder plus Duet3D magnetic shaft encoder, 2=quadrature encoder on motor shaft, 3=Duet3D magnetic shaft encoder",
          "label": "Tn",
          "optional": true,
          "tag": "T",
          "values": []
        },
        {
          "description": " Quadrature encoder pulses per revolution, for encoder types 1 and 2 only. Not required for a magnetic shaft encoder",
          "label": "Cn.n",
          "optional": true,
          "tag": "C",
          "values": []
        },
        {
          "description": " Position error thresholds in full motor steps. Exceeding m.m is reported as a driver error, exceeding n.n as a driver warning. Default 2.0:4.0, and a threshold of zero disables that report",
          "label": "En.n:m.m",
          "optional": true,
          "tag": "E",
          "values": []
        },
        {
          "description": " Motor full steps per revolution, default 200 (RepRapFirmware 3.5 and later only)",
          "label": "Sn",
          "optional": true,
          "tag": "S",
          "values": []
        },
        {
          "description": " Proportional constant",
          "label": "Rn.n",
          "optional": true,
          "tag": "R",
          "values": []
        },
        {
          "description": " Integral constant",
          "label": "In.n",
          "optional": true,
          "tag": "I",
          "values": []
        },
        {
          "description": " Derivative constant",
          "label": "Dn.n",
          "optional": true,
          "tag": "D",
          "values": []
        },
        {
          "description": " Velocity feedforward constant (RepRapFirmware 3.5 and later only)",
          "label": "Vn.n",
          "optional": true,
          "tag": "V",
          "values": []
        },
        {
          "description": " Acceleration feedforward constant (RepRapFirmware 3.5 and later only)",
          "label": "An.n",
          "optional": true,
          "tag": "A",
          "values": []
        },
        {
          "description": " Position error deadband in full steps. While no movement is commanded, position errors up to this value are ignored by the closed loop controller so that it does not react to encoder noise at standstill; larger errors are corrected as normal. By default the deadband is set automatically to the spacing of one encoder count; a positive value overrides this, B0 disables the deadband, and a negative value restores the automatic setting (RepRapFirmware after 3.7.0-beta.3)",
          "label": "Bn.n",
          "optional": true,
          "tag": "B",
          "values": []
        },
        {
          "description": " Motor torque in newton-metres per amp of peak motor current, needed only when the driver is used in torque mode, see M569.4 (RepRapFirmware 3.5 and later only)",
          "label": "Qn.n",
          "optional": true,
          "tag": "Q",
          "values": []
        },
        {
          "description": " Type of magnetic encoder, only relevant for encoder types 1 and 3, default \"as5047d\" (RepRapFirmware 3.6.2 and later only)",
          "label": "Y\"type\"",
          "optional": true,
          "tag": "Y",
          "values": []
        },
        {
          "description": " Minimum holding current as a percentage of the configured current when operating in closed loop mode (RepRapFirmware 3.5 and earlier only)",
          "label": "Hn",
          "optional": true,
          "tag": "H",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M569.1: Stepper driver closed loop configuration",
      "url": "https://reprap.org/wiki/G-code#M569.1:_Stepper_driver_closed_loop_configuration"
    }
  ],
  "M569.2": [
    {
      "brief": "",
      "codes": [
        "M569.2"
      ],
      "id": "RepRap.M569.2[0]",
      "parameters": [
        {
          "description": " Motor driver number",
          "label": "Pnn",
          "optional": true,
          "tag": "P",
          "values": []
        },
        {
          "description": " Register number, 0-127",
          "label": "Rnn",
          "optional": true,
          "tag": "R",
          "values": []
        },
        {
          "description": " Value to write (optional)",
          "label": "Vnnnn",
          "optional": true,
          "tag": "V",
          "values": []
        },
        {
          "description": " Harmonic of the electrical cycle to correct, must be a multiple of 4 (4, 8, 12 or 16) (RepRapFirmware after 3.7.0-beta.3 only)",
          "label": "Snn",
          "optional": true,
          "tag": "S",
          "values": []
        },
        {
          "description": " Correction magnitude in degrees, 0 to 90. J0 removes the correction for that harmonic (RepRapFirmware after 3.7.0-beta.3 only)",
          "label": "Jnnn",
          "optional": true,
          "tag": "J",
          "values": []
        },
        {
          "description": " Correction phase in degrees, 0 or 180, default 0 (RepRapFirmware after 3.7.0-beta.3 only)",
          "label": "Onnn",
          "optional": true,
          "tag": "O",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M569.2: Read or write any stepper driver register",
      "url": "https://reprap.org/wiki/G-code#M569.2:_Read_or_write_any_stepper_driver_register"
    }
  ],
  "M569.3": [
    {
      "brief": "This causes the RepRap machine to report its current motor encoder positions to the host in units of arc degrees (1/360'ths of turns), relative to some reference position that you set with the S parameter.\nBefore the first call with the S parameter, the reference is unknown and arbitrary.",
      "codes": [
        "M569.3"
      ],
      "id": "RepRap.M569.3[0]",
      "parameters": [
        {
          "description": " or Pn.n Motor driver number, or board address and driver number. Several (remote) drivers may be specified, separated by colon. No more than number of visible axes, as specified by M584 P parameter, are allowed.",
          "label": "Pn",
          "optional": true,
          "tag": "P",
          "values": []
        },
        {
          "description": " Sets an encoder reference point. Current and subsequent M569.3 Pn.n calls returns numbers that are relative to the M569.3 Pn.n S call.",
          "label": "S",
          "optional": true,
          "tag": "S",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M569.3: Read Motor Driver Encoder",
      "url": "https://reprap.org/wiki/G-code#M569.3:_Read_Motor_Driver_Encoder"
    }
  ],
  "M569.4": [
    {
      "brief": "Tell one or more motor drivers to apply a specified torque regardless of position.",
      "codes": [
        "M569.4"
      ],
      "id": "RepRap.M569.4[0]",
      "parameters": [
        {
          "description": " or Pn.n Motor driver number, or board address and driver number. Can also be a colon separated list of driver numbers.",
          "label": "Pn",
          "optional": true,
          "tag": "P",
          "values": []
        },
        {
          "description": " Where n is the mode/torque to apply in units of Nm. Newer Hangprinters might use units of N.",
          "label": "Tn",
          "optional": true,
          "tag": "T",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M569.4: Set Motor Driver Torque Mode",
      "url": "https://reprap.org/wiki/G-code#M569.4:_Set_Motor_Driver_Torque_Mode"
    }
  ],
  "M569.5": [
    {
      "brief": "",
      "codes": [
        "M569.5"
      ],
      "id": "RepRap.M569.5[0]",
      "parameters": [
        {
          "description": " Motor CAN board address and driver number",
          "label": "Pn.n",
          "optional": true,
          "tag": "P",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M569.5: Collect Data from Closed-loop Driver",
      "url": "https://reprap.org/wiki/G-code#M569.5:_Collect_Data_from_Closed-loop_Driver"
    }
  ],
  "M569.6": [
    {
      "brief": "",
      "codes": [
        "M569.6"
      ],
      "id": "RepRap.M569.6[0]",
      "parameters": [
        {
          "description": " Motor CAN board address and driver number",
          "label": "Pn.n",
          "optional": true,
          "tag": "P",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M569.6: Execute Closed-loop Driver Tuning Move",
      "url": "https://reprap.org/wiki/G-code#M569.6:_Execute_Closed-loop_Driver_Tuning_Move"
    }
  ],
  "M569.7": [
    {
      "brief": "",
      "codes": [
        "M569.7"
      ],
      "id": "RepRap.M569.7[0]",
      "parameters": [
        {
          "description": " Motor CAN board address (if applicable) and driver number",
          "label": "Pn.n",
          "optional": true,
          "tag": "P",
          "values": []
        },
        {
          "description": " Port name of the brake control port. The port must be on the same CAN board as the driver. The CAN address does not need to be specified in the port name, but if it is then it must be the same as the driver address.",
          "label": "C\"port\"",
          "optional": true,
          "tag": "C",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M569.7: Configure motor brake port",
      "url": "https://reprap.org/wiki/G-code#M569.7:_Configure_motor_brake_port"
    }
  ],
  "M569.8": [
    {
      "brief": "",
      "codes": [
        "M569.8"
      ],
      "id": "RepRap.M569.8[0]",
      "parameters": [
        {
          "description": " or Pn.n Motor driver number, or board address and driver number. Can also be a colon separated list of driver numbers.",
          "label": "Pn",
          "optional": true,
          "tag": "P",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M569.8: Read Axis Force",
      "url": "https://reprap.org/wiki/G-code#M569.8:_Read_Axis_Force"
    }
  ],
  "M569.9": [
    {
      "brief": "",
      "codes": [
        "M569.9"
      ],
      "id": "RepRap.M569.9[0]",
      "parameters": [
        {
          "description": " or Pnn.n Motor driver number.",
          "label": "Pnn",
          "optional": true,
          "tag": "P",
          "values": []
        },
        {
          "description": "  Driver sense resistor value  in Ohms.",
          "label": "Rnnnn",
          "optional": true,
          "tag": "R",
          "values": []
        },
        {
          "description": " Driver max current value in Amps.",
          "label": "Snnnn",
          "optional": true,
          "tag": "S",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M569.9: Sets the driver sense resistor and maximum current",
      "url": "https://reprap.org/wiki/G-code#M569.9:_Sets_the_driver_sense_resistor_and_maximum_current"
    }
  ],
  "M570": [
    {
      "brief": "",
      "codes": [
        "M570"
      ],
      "id": "RepRap.M570[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M570: Configure heater fault detection",
      "url": "https://reprap.org/wiki/G-code#M570:_Configure_heater_fault_detection"
    }
  ],
  "M571": [
    {
      "brief": "",
      "codes": [
        "M571"
      ],
      "id": "RepRap.M571[0]",
      "parameters": [
        {
          "description": " Output value. In RepRapFirmware 3.7.1 and later an optional second value Snnn:nnn sets the output value of the retraction port; a single value is used for both ports",
          "label": "Snnn",
          "optional": true,
          "tag": "S",
          "values": []
        },
        {
          "description": " GpOut port number to use (RepRapFirmware 3.6.0 and later). The port must have been created with M950 and must be on the main board. In RepRapFirmware 3.7.1 and later an optional second port number Pnnn:nnn is turned on while any extruder retracts; -1 means no port",
          "label": "Pnnn",
          "optional": true,
          "tag": "P",
          "values": []
        },
        {
          "description": " Name of the pin to use (RepRapFirmware 3.0 to 3.5.x)",
          "label": "P\"pin-name\"",
          "optional": true,
          "tag": "P",
          "values": []
        },
        {
          "description": " Output PWM frequency (RepRapFirmware 3.2 to 3.5.x)",
          "label": "Qnnn",
          "optional": true,
          "tag": "Q",
          "values": []
        },
        {
          "description": " Output PWM frequency (RepRapFirmware 1.17 to 3.4.x)",
          "label": "Fnnn",
          "optional": true,
          "tag": "F",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M571: Set output on extrude",
      "url": "https://reprap.org/wiki/G-code#M571:_Set_output_on_extrude"
    }
  ],
  "M572": [
    {
      "brief": "",
      "codes": [
        "M572"
      ],
      "id": "RepRap.M572[0]",
      "parameters": [
        {
          "description": " Extruder number",
          "label": "Dnnn",
          "optional": true,
          "tag": "D",
          "values": []
        },
        {
          "description": " Extruder number (not supported yet) ",
          "label": "Tnnn",
          "optional": true,
          "tag": "T",
          "values": []
        },
        {
          "description": " Pressure advance amount (in seconds)",
          "label": "Snnn",
          "optional": true,
          "tag": "S",
          "values": []
        },
        {
          "description": " Set the pressure advance value. Range is 0. to 1.0 seconds. If zero the pressure advance is disabled.",
          "label": "Snnn",
          "optional": true,
          "tag": "S",
          "values": []
        },
        {
          "description": " Set a time range in seconds used for calculating the average extruder velocity for pressure advance. Range between 0. and 0.2 Default value is 0.04.",
          "label": "Wnnn",
          "optional": true,
          "tag": "W",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M572: Set or report extruder pressure advance",
      "url": "https://reprap.org/wiki/G-code#M572:_Set_or_report_extruder_pressure_advance"
    }
  ],
  "M573": [
    {
      "brief": "",
      "codes": [
        "M573"
      ],
      "id": "RepRap.M573[0]",
      "parameters": [
        {
          "description": " Heater number",
          "label": "Pnnn",
          "optional": true,
          "tag": "P",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M573: Report heater PWM",
      "url": "https://reprap.org/wiki/G-code#M573:_Report_heater_PWM"
    }
  ],
  "M574": [
    {
      "brief": "",
      "codes": [
        "M574"
      ],
      "id": "RepRap.M574[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M574: Set endstop configuration",
      "url": "https://reprap.org/wiki/G-code#M574:_Set_endstop_configuration"
    }
  ],
  "M575": [
    {
      "brief": "",
      "codes": [
        "M575"
      ],
      "id": "RepRap.M575[0]",
      "parameters": [
        {
          "description": " Serial channel number",
          "label": "Pnnn",
          "optional": true,
          "tag": "P",
          "values": []
        },
        {
          "description": " Baud rate (optional)",
          "label": "Bnnn",
          "optional": true,
          "tag": "B",
          "values": []
        },
        {
          "description": " Protocol (optional)",
          "label": "Snnn",
          "optional": true,
          "tag": "S",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M575: Set serial comms parameters",
      "url": "https://reprap.org/wiki/G-code#M575:_Set_serial_comms_parameters"
    }
  ],
  "M576": [
    {
      "brief": "",
      "codes": [
        "M576"
      ],
      "id": "RepRap.M576[0]",
      "parameters": [
        {
          "description": " Maximum delay between full SPI transfers (in ms, defaults to 25ms)",
          "label": "Snnn",
          "optional": true,
          "tag": "S",
          "values": []
        },
        {
          "description": " Maximum delay between full SPI transfers when a file is open (in ms, defaults to 5ms)",
          "label": "Fnnn",
          "optional": true,
          "tag": "F",
          "values": []
        },
        {
          "description": " Number of events required to skip the delay (defaults to 4)",
          "label": "Pnnn",
          "optional": true,
          "tag": "P",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M576: Set SPI comms parameters",
      "url": "https://reprap.org/wiki/G-code#M576:_Set_SPI_comms_parameters"
    }
  ],
  "M577": [
    {
      "brief": "",
      "codes": [
        "M577"
      ],
      "id": "RepRap.M577[0]",
      "parameters": [
        {
          "description": " Desired endstop level",
          "label": "Snnn",
          "optional": true,
          "tag": "S",
          "values": []
        },
        {
          "description": " Select X axis endstop",
          "label": "Xnnn",
          "optional": true,
          "tag": "X",
          "values": []
        },
        {
          "description": " Select Y axis endstop",
          "label": "Ynnn",
          "optional": true,
          "tag": "Y",
          "values": []
        },
        {
          "description": " Select Z axis endstop",
          "label": "Znnn",
          "optional": true,
          "tag": "Z",
          "values": []
        },
        {
          "description": " Select extruder drive endstop",
          "label": "Ennn",
          "optional": true,
          "tag": "E",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M577: Wait until endstop is triggered",
      "url": "https://reprap.org/wiki/G-code#M577:_Wait_until_endstop_is_triggered"
    }
  ],
  "M578": [
    {
      "brief": "",
      "codes": [
        "M578"
      ],
      "id": "RepRap.M578[0]",
      "parameters": [
        {
          "description": " Inkjet head number",
          "label": "Pnnn",
          "optional": true,
          "tag": "P",
          "values": []
        },
        {
          "description": " Bit pattern",
          "label": "Snnn",
          "optional": true,
          "tag": "S",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M578: Fire inkjet bits",
      "url": "https://reprap.org/wiki/G-code#M578:_Fire_inkjet_bits"
    }
  ],
  "M579": [
    {
      "brief": "",
      "codes": [
        "M579"
      ],
      "id": "RepRap.M579[0]",
      "parameters": [
        {
          "description": " Scale factor for X axis",
          "label": "Xnnn",
          "optional": true,
          "tag": "X",
          "values": []
        },
        {
          "description": " Scale factor for Y axis",
          "label": "Ynnn",
          "optional": true,
          "tag": "Y",
          "values": []
        },
        {
          "description": " Scale factor for Z axis",
          "label": "Znnn",
          "optional": true,
          "tag": "Z",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M579: Scale Cartesian axes",
      "url": "https://reprap.org/wiki/G-code#M579:_Scale_Cartesian_axes"
    }
  ],
  "M580": [
    {
      "brief": "",
      "codes": [
        "M580"
      ],
      "id": "RepRap.M580[0]",
      "parameters": [
        {
          "description": " Whether Roland mode should be activated",
          "label": "Rnnn",
          "optional": true,
          "tag": "R",
          "values": []
        },
        {
          "description": " Initial text to send to the Roland controller",
          "label": "Pnnn",
          "optional": true,
          "tag": "P",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M580: Select Roland",
      "url": "https://reprap.org/wiki/G-code#M580:_Select_Roland"
    }
  ],
  "M581": [
    {
      "brief": "",
      "codes": [
        "M581"
      ],
      "id": "RepRap.M581[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M581: Configure external trigger",
      "url": "https://reprap.org/wiki/G-code#M581:_Configure_external_trigger"
    }
  ],
  "M581.1": [
    {
      "brief": "",
      "codes": [
        "M581.1"
      ],
      "id": "RepRap.M581.1[0]",
      "parameters": [
        {
          "description": " (required) Logical trigger number, from zero up to a firmware-specific maximum",
          "label": "Tnn",
          "optional": true,
          "tag": "T",
          "values": []
        },
        {
          "description": " The object model expression to use, or P-1 to delete the trigger",
          "label": "P\"expression\"",
          "optional": true,
          "tag": "P",
          "values": []
        },
        {
          "description": " Enable condition: trigger at any time (R0, default), only when printing a file from SD card (R1), or only when not printing a file from SD card (R2). R-1 temporarily disables the trigger.",
          "label": "R",
          "optional": true,
          "tag": "R",
          "values": []
        },
        {
          "description": " Action when the trigger fires, see M581 (RepRapFirmware 3.7.1 and later only)",
          "label": "Kn",
          "optional": true,
          "tag": "K",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M581.1: Configure external trigger on expression",
      "url": "https://reprap.org/wiki/G-code#M581.1:_Configure_external_trigger_on_expression"
    }
  ],
  "M582": [
    {
      "brief": "",
      "codes": [
        "M582"
      ],
      "id": "RepRap.M582[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M582: Check external trigger",
      "url": "https://reprap.org/wiki/G-code#M582:_Check_external_trigger"
    }
  ],
  "M584": [
    {
      "brief": "",
      "codes": [
        "M584"
      ],
      "id": "RepRap.M584[0]",
      "parameters": [
        {
          "description": " Driver number(s) for X motor(s)",
          "label": "Xnnn",
          "optional": true,
          "tag": "X",
          "values": []
        },
        {
          "description": " Driver number(s) for Y motor(s)",
          "label": "Ynnn",
          "optional": true,
          "tag": "Y",
          "values": []
        },
        {
          "description": " Driver number(s) for Z motor(s)",
          "label": "Znnn",
          "optional": true,
          "tag": "Z",
          "values": []
        },
        {
          "description": " Driver number(s) for additional axes U, V, W, A, B and C (UVW RepRapFirmware 1.16 and later; ABC RepRapFirmware 1.19 and later)",
          "label": "U,V,W, A, B, Cnnn",
          "optional": true,
          "tag": "U",
          "values": []
        },
        {
          "description": " Driver number(s) for E motor(s)",
          "label": "Ennn",
          "optional": true,
          "tag": "E",
          "values": []
        },
        {
          "description": " Number of visible axes, defaults to the total number of axes configured.",
          "label": "Pnnn",
          "optional": true,
          "tag": "P",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M584: Set drive mapping",
      "url": "https://reprap.org/wiki/G-code#M584:_Set_drive_mapping"
    }
  ],
  "M585": [
    {
      "brief": "In machines with a tool probe this probes the currently selected tool against it and corrects the offsets set by the G10 command (q.v.).",
      "codes": [
        "M585"
      ],
      "id": "RepRap.M585[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M585: Probe Tool",
      "url": "https://reprap.org/wiki/G-code#M585:_Probe_Tool"
    }
  ],
  "M586": [
    {
      "brief": "",
      "codes": [
        "M586"
      ],
      "id": "RepRap.M586[0]",
      "parameters": [
        {
          "description": " Protocol: 0 = HTTP or HTTPS, 1 = FTP or SFTP, 2 = Telnet or SSH, 3 - multicast discovery protocol (RepRapFirmware 3.4 and later), 4 = MQTT (RepRapFirmware 3.5 and later) (where two choices are given, which one depends on the T parameter)",
          "label": "Pnn",
          "optional": true,
          "tag": "P",
          "values": []
        },
        {
          "description": " 0 = disable this protocol, 1 = enable this protocol",
          "label": "Snn",
          "optional": true,
          "tag": "S",
          "values": []
        },
        {
          "description": " TCP port number to use for the specified protocol. Ignored unless S = 1. If this parameter is not provided then the default port for that protocol and TLS setting is used.",
          "label": "Rnn",
          "optional": true,
          "tag": "R",
          "values": []
        },
        {
          "description": " 0 = plain protocol (default), 1 = TLS variant. Ignored unless S = 1. In RepRapFirmware 3.7 and later in standalone mode the TLS variants are HTTPS, FTPS and TelnetS on default ports 443, 990 and 992. They need M552 T1 and are enabled independently of the plain protocols, so M586 P0 S1 T1 adds HTTPS and leaves HTTP running, and M586 Pn S0 disables both variants. In SBC mode the TLS variants are HTTPS, SFTP and SSH.",
          "label": "Tn",
          "optional": true,
          "tag": "T",
          "values": []
        },
        {
          "description": " Set or reset allowed site for cross-orgin HTTP requests (RRF > 3.2-b4.1)",
          "label": "C\"site\"",
          "optional": true,
          "tag": "C",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M586: Configure network protocols",
      "url": "https://reprap.org/wiki/G-code#M586:_Configure_network_protocols"
    }
  ],
  "M586.4": [
    {
      "brief": "",
      "codes": [
        "M586.4"
      ],
      "id": "RepRap.M586.4[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M586.4: Configure MQTT server",
      "url": "https://reprap.org/wiki/G-code#M586.4:_Configure_MQTT_server"
    }
  ],
  "M587": [
    {
      "brief": "",
      "codes": [
        "M587"
      ],
      "id": "RepRap.M587[0]",
      "parameters": [
        {
          "description": " Network SSID",
          "label": "Sccc",
          "optional": true,
          "tag": "S",
          "values": []
        },
        {
          "description": " Network password",
          "label": "Pccc",
          "optional": true,
          "tag": "P",
          "values": []
        },
        {
          "description": " (optional) IP address to use when connected to this network. If zero or not specified then an IP address will be acquired via DHCP.",
          "label": "Inn.nn.nn.nn",
          "optional": true,
          "tag": "I",
          "values": []
        },
        {
          "description": " (optional) Gateway IP address to use when connected to this network.",
          "label": "Jnn.nn.nn.nn",
          "optional": true,
          "tag": "J",
          "values": []
        },
        {
          "description": " (optional) Netmask to use when connected to this network",
          "label": "Knn.nn.nn.nn",
          "optional": true,
          "tag": "K",
          "values": []
        },
        {
          "description": " (optional, supported only by DuetPi + DSF v3.3 or newer) DNS server to use",
          "label": "Lnn.nn.nn.nn",
          "optional": true,
          "tag": "L",
          "values": []
        },
        {
          "description": " (supported only by DuetPi + DSF v3.3 or newer) Country code for the WiFi adapter, only required if not set before",
          "label": "Cnnn",
          "optional": true,
          "tag": "C",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M587: Store WiFi host network in list, or list stored networks",
      "url": "https://reprap.org/wiki/G-code#M587:_Store_WiFi_host_network_in_list.2C_or_list_stored_networks"
    }
  ],
  "M588": [
    {
      "brief": "",
      "codes": [
        "M588"
      ],
      "id": "RepRap.M588[0]",
      "parameters": [
        {
          "description": " SSID to remove from the networks list",
          "label": "Sccc",
          "optional": true,
          "tag": "S",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M588: Forget WiFi host network",
      "url": "https://reprap.org/wiki/G-code#M588:_Forget_WiFi_host_network"
    }
  ],
  "M589": [
    {
      "brief": "",
      "codes": [
        "M589"
      ],
      "id": "RepRap.M589[0]",
      "parameters": [
        {
          "description": " The SSID that the WiFi interface should use when it is commanded to run as an access point",
          "label": "Sccc",
          "optional": true,
          "tag": "S",
          "values": []
        },
        {
          "description": " The WiFi password",
          "label": "Pccc",
          "optional": true,
          "tag": "P",
          "values": []
        },
        {
          "description": " The IP address to use",
          "label": "Inn.nn.nn.nn",
          "optional": true,
          "tag": "I",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M589: Configure access point parameters",
      "url": "https://reprap.org/wiki/G-code#M589:_Configure_access_point_parameters"
    }
  ],
  "M590": [
    {
      "brief": "Report the current tool type, which may be \"Extruder,\" \"Picker,\" \"Laser,\" \"Foam Cutter,\" \"Milling,\" or any others implemented by the machine. Also report the tool index, such as \"0x01\" for the second extruder.",
      "codes": [
        "M590"
      ],
      "id": "RepRap.M590[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M590: Report current tool type and index",
      "url": "https://reprap.org/wiki/G-code#M590:_Report_current_tool_type_and_index"
    }
  ],
  "M591": [
    {
      "brief": "This configures filament sensing for the specified extruder. The sensor may be a simple filament presence detector, or a device that measures movement of filament, or both. The action on detecting a filament error is firmware-dependent, but would typically be to run a macro and/or to pause the print and display a message. In RepRapFirmware 3.7.0-beta.3 and later, monitors that can detect filament presence report it in the object model as sensors.filamentMonitors[].filamentPresent, and the presence and motion indications are available as virtual general purpose input ports, see M950.",
      "codes": [
        "M591"
      ],
      "id": "RepRap.M591[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M591: Configure filament monitoring",
      "url": "https://reprap.org/wiki/G-code#M591:_Configure_filament_monitoring"
    }
  ],
  "M592": [
    {
      "brief": "",
      "codes": [
        "M592"
      ],
      "id": "RepRap.M592[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M592: Configure nonlinear extrusion",
      "url": "https://reprap.org/wiki/G-code#M592:_Configure_nonlinear_extrusion"
    }
  ],
  "M593": [
    {
      "brief": "Note: RepRapFirmware 2.02 thru 3.2 implemented a primitive form of input shaping called Dynamic Acceleration Adjustment, supporting just the F parameter. This support has been replaced in RRF 3.4 and later by the more sophisticated forms of input shaping described here.",
      "codes": [
        "M593"
      ],
      "id": "RepRap.M593[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M593: Configure Input Shaping",
      "url": "https://reprap.org/wiki/G-code#M593:_Configure_Input_Shaping"
    }
  ],
  "M594": [
    {
      "brief": "",
      "codes": [
        "M594"
      ],
      "id": "RepRap.M594[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M594: Enter/Leave Height Following mode",
      "url": "https://reprap.org/wiki/G-code#M594:_Enter.2FLeave_Height_Following_mode"
    }
  ],
  "M595": [
    {
      "brief": "",
      "codes": [
        "M595"
      ],
      "id": "RepRap.M595[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M595: Set movement queue length",
      "url": "https://reprap.org/wiki/G-code#M595:_Set_movement_queue_length"
    }
  ],
  "M596": [
    {
      "brief": "",
      "codes": [
        "M596"
      ],
      "id": "RepRap.M596[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M596: Select movement queue number",
      "url": "https://reprap.org/wiki/G-code#M596:_Select_movement_queue_number"
    }
  ],
  "M597": [
    {
      "brief": "",
      "codes": [
        "M597"
      ],
      "id": "RepRap.M597[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M597: Collision avoidance",
      "url": "https://reprap.org/wiki/G-code#M597:_Collision_avoidance"
    }
  ],
  "M598": [
    {
      "brief": "This command has no parameters. It is for systems having multiple motion systems that can be moved independently and asynchronously. It is only valid within a job file. It causes the file reader for each motion system to wait at this instruction until all the file readers have reached it and all moves queued for any motion system have been completed.",
      "codes": [
        "M598"
      ],
      "id": "RepRap.M598[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M598: Sync motion systems",
      "url": "https://reprap.org/wiki/G-code#M598:_Sync_motion_systems"
    }
  ],
  "M599": [
    {
      "brief": "",
      "codes": [
        "M599"
      ],
      "id": "RepRap.M599[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M599: Define keepout zone",
      "url": "https://reprap.org/wiki/G-code#M599:_Define_keepout_zone"
    }
  ],
  "M6": [
    {
      "brief": "",
      "codes": [
        "M6"
      ],
      "id": "RepRap.M6[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M6: Tool change",
      "url": "https://reprap.org/wiki/G-code#M6:_Tool_change"
    }
  ],
  "M600": [
    {
      "brief": "",
      "codes": [
        "M600"
      ],
      "id": "RepRap.M600[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M600: Set line cross section",
      "url": "https://reprap.org/wiki/G-code#M600:_Set_line_cross_section"
    },
    {
      "brief": "Pause for filament change.",
      "codes": [
        "M600"
      ],
      "id": "RepRap.M600[1]",
      "parameters": [
        {
          "description": "",
          "label": "X[pos]",
          "optional": true,
          "tag": "X",
          "values": []
        },
        {
          "description": "",
          "label": "Y[pos]",
          "optional": true,
          "tag": "Y",
          "values": []
        },
        {
          "description": "",
          "label": "Z[relative lift]",
          "optional": true,
          "tag": "Z",
          "values": []
        },
        {
          "description": "",
          "label": "E[initial retract]",
          "optional": true,
          "tag": "E",
          "values": []
        },
        {
          "description": "",
          "label": "L[later retract distance for removal]",
          "optional": true,
          "tag": "L",
          "values": []
        },
        {
          "description": " Automatically (only Prusa Firmware with MMU connected)",
          "label": "AUTO",
          "optional": true,
          "tag": "A",
          "values": []
        },
        {
          "description": " (no return) Don't return to the previous position after filament change",
          "label": "N",
          "optional": true,
          "tag": "N",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M600: Filament change pause",
      "url": "https://reprap.org/wiki/G-code#M600:_Filament_change_pause"
    }
  ],
  "M601": [
    {
      "brief": "Without any parameters it will park the extruder to default or last set position.\nThe default pause position will be set during power up and a reset, the new pause positions aren't permanent.",
      "codes": [
        "M601"
      ],
      "id": "RepRap.M601[0]",
      "parameters": [
        {
          "description": " X position to park ",
          "label": "X",
          "optional": true,
          "tag": "X",
          "values": []
        },
        {
          "description": " Y position to park ",
          "label": "Y",
          "optional": true,
          "tag": "Y",
          "values": []
        },
        {
          "description": " Z raise before park ",
          "label": "Z",
          "optional": true,
          "tag": "Z",
          "values": []
        },
        {
          "description": " Set values [S0 = set to default values | S1 = set values] without pausing ",
          "label": "S",
          "optional": true,
          "tag": "S",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M601: Pause print",
      "url": "https://reprap.org/wiki/G-code#M601:_Pause_print"
    }
  ],
  "M602": [
    {
      "brief": "Resumes print on Prusa i3 MK2/s,MK2.5/s,MK3/s.",
      "codes": [
        "M602"
      ],
      "id": "RepRap.M602[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M602: Resume print",
      "url": "https://reprap.org/wiki/G-code#M602:_Resume_print"
    }
  ],
  "M603": [
    {
      "brief": "Stop print on Prusa i3 MK2/s, MK2.5/s, and MK3/s.",
      "codes": [
        "M603"
      ],
      "id": "RepRap.M603[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M603: Stop print (Prusa i3)",
      "url": "https://reprap.org/wiki/G-code#M603:_Stop_print_.28Prusa_i3.29"
    },
    {
      "brief": "This command configures Filament Change behavior in Marlin Firmware and in Prusa Buddy firmware.",
      "codes": [
        "M603"
      ],
      "id": "RepRap.M603[1]",
      "parameters": [
        {
          "description": " Select extruder to configure, active extruder if not specified (not used yet)",
          "label": "T[toolhead]",
          "optional": true,
          "tag": "T",
          "values": []
        },
        {
          "description": " Retract distance for removal, for the specified extruder.",
          "label": "U[distance]",
          "optional": true,
          "tag": "U",
          "values": []
        },
        {
          "description": " Extrude distance for insertion, for the specified extruder.",
          "label": "L[distance]",
          "optional": true,
          "tag": "L",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M603: Configure Filament Change",
      "url": "https://reprap.org/wiki/G-code#M603:_Configure_Filament_Change"
    }
  ],
  "M604": [
    {
      "brief": "This is expected to be set as end-print command in host systems like Octoprint.",
      "codes": [
        "M604"
      ],
      "id": "RepRap.M604[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M604: Abort serial print",
      "url": "https://reprap.org/wiki/G-code#M604:_Abort_serial_print"
    }
  ],
  "M605": [
    {
      "brief": "Set Dual X-Carriage movement mode.",
      "codes": [
        "M605"
      ],
      "id": "RepRap.M605[0]",
      "parameters": [
        {
          "description": " Mode (see below)",
          "label": "S[mode]",
          "optional": true,
          "tag": "S",
          "values": []
        },
        {
          "description": " Optional X offset for Mode 2",
          "label": "X[duplication x-offset]",
          "optional": true,
          "tag": "X",
          "values": []
        },
        {
          "description": " Optional temperature difference for Mode 2",
          "label": "R[duplication temp offset]",
          "optional": true,
          "tag": "R",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M605: Set dual x-carriage movement mode",
      "url": "https://reprap.org/wiki/G-code#M605:_Set_dual_x-carriage_movement_mode"
    }
  ],
  "M606": [
    {
      "brief": "",
      "codes": [
        "M606"
      ],
      "id": "RepRap.M606[0]",
      "parameters": [
        {
          "description": " Mode, must be 1 (other values are reserved for future use).",
          "label": "S[mode]",
          "optional": true,
          "tag": "S",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M606: Fork input file reader",
      "url": "https://reprap.org/wiki/G-code#M606:_Fork_input_file_reader"
    }
  ],
  "M650": [
    {
      "brief": "This command is sent by nanoDLP to set the parameters for the peel move used after curing a layer. RepRapFirmware 2.02 ignores it. If using RepRapFirmware 2.03 or later you can create a empty file M650.g to cause it to be ignored.",
      "codes": [
        "M650"
      ],
      "id": "RepRap.M650[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M650: Set peel move parameters",
      "url": "https://reprap.org/wiki/G-code#M650:_Set_peel_move_parameters"
    }
  ],
  "M651": [
    {
      "brief": "This command is sent by nanoDLP to execute a peel move after curing a layer. RepRapFirmware 2.02 executes macro /sys/peel-move.g in response to this command. For RepRapFirmware 2.03 and later, create a macro file M651.g containing the commands required to execute the peel move.",
      "codes": [
        "M651"
      ],
      "id": "RepRap.M651[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M651: Execute peel move",
      "url": "https://reprap.org/wiki/G-code#M651:_Execute_peel_move"
    }
  ],
  "M655": [
    {
      "brief": "",
      "codes": [
        "M655"
      ],
      "id": "RepRap.M655[0]",
      "parameters": [
        {
          "description": " CAN address of target board",
          "label": "Bnn",
          "optional": true,
          "tag": "B",
          "values": []
        },
        {
          "description": " Reduced string parameter, for example CAN address and port name",
          "label": "C\"nn.string\"",
          "optional": true,
          "tag": "C",
          "values": []
        },
        {
          "description": " Normal string parameter",
          "label": "A\"string\"",
          "optional": true,
          "tag": "A",
          "values": []
        },
        {
          "description": " Unsigned integer parameter, maximum 65535",
          "label": "Pnnn",
          "optional": true,
          "tag": "P",
          "values": []
        },
        {
          "description": " Signed integer parameters",
          "label": "R, S",
          "optional": true,
          "tag": "R",
          "values": []
        },
        {
          "description": " Floating point parameters",
          "label": "E, F",
          "optional": true,
          "tag": "E",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M655: Send request to custom CAN-connected expansion board",
      "url": "https://reprap.org/wiki/G-code#M655:_Send_request_to_custom_CAN-connected_expansion_board"
    }
  ],
  "M665": [
    {
      "brief": "",
      "codes": [
        "M665"
      ],
      "id": "RepRap.M665[0]",
      "parameters": [
        {
          "description": " Diagonal rod length",
          "label": "Lnnn",
          "optional": true,
          "tag": "L",
          "values": []
        },
        {
          "description": " Delta radius",
          "label": "Rnnn",
          "optional": true,
          "tag": "R",
          "values": []
        },
        {
          "description": " Segments per second",
          "label": "Snnn",
          "optional": true,
          "tag": "S",
          "values": []
        },
        {
          "description": " Safe probing radius",
          "label": "Bnnn",
          "optional": true,
          "tag": "B",
          "values": []
        },
        {
          "description": " Delta height defined as nozzle height above the bed when homed after allowing for endstop corrections ",
          "label": "Hnnn",
          "optional": true,
          "tag": "H",
          "values": []
        },
        {
          "description": " X tower position correction",
          "label": "Xnnn",
          "optional": true,
          "tag": "X",
          "values": []
        },
        {
          "description": " Y tower position correction",
          "label": "Ynnn",
          "optional": true,
          "tag": "Y",
          "values": []
        },
        {
          "description": " Z tower position correction",
          "label": "Znnn",
          "optional": true,
          "tag": "Z",
          "values": []
        },
        {
          "description": " X tower diagonal rod trim. (Marlin 2.0.6+)",
          "label": "Annn",
          "optional": true,
          "tag": "A",
          "values": []
        },
        {
          "description": " Y tower diagonal rod trim. (Marlin 2.0.6+)",
          "label": "Bnnn",
          "optional": true,
          "tag": "B",
          "values": []
        },
        {
          "description": " Z tower diagonal rod trim. (Marlin 2.0.6+)",
          "label": "Cnnn",
          "optional": true,
          "tag": "C",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M665: Set delta configuration",
      "url": "https://reprap.org/wiki/G-code#M665:_Set_delta_configuration"
    }
  ],
  "M666": [
    {
      "brief": "",
      "codes": [
        "M666"
      ],
      "id": "RepRap.M666[0]",
      "parameters": [
        {
          "description": " X axis endstop adjustment",
          "label": "Xnnn",
          "optional": true,
          "tag": "X",
          "values": []
        },
        {
          "description": " Y axis endstop adjustment",
          "label": "Ynnn",
          "optional": true,
          "tag": "Y",
          "values": []
        },
        {
          "description": " Z axis endstop adjustment",
          "label": "Znnn",
          "optional": true,
          "tag": "Z",
          "values": []
        },
        {
          "description": " X bed tilt in percent",
          "label": "Annn",
          "optional": true,
          "tag": "A",
          "values": []
        },
        {
          "description": " Y bed tilt in percent",
          "label": "Bnnn",
          "optional": true,
          "tag": "B",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M666: Set delta endstop adjustment",
      "url": "https://reprap.org/wiki/G-code#M666:_Set_delta_endstop_adjustment"
    }
  ],
  "M667": [
    {
      "brief": "",
      "codes": [
        "M667"
      ],
      "id": "RepRap.M667[0]",
      "parameters": [
        {
          "description": " CoreXY mode",
          "label": "Snnn",
          "optional": true,
          "tag": "S",
          "values": []
        },
        {
          "description": " X axis scale factor (RepRapFirmware 2.02 and earlier)",
          "label": "Xnnn",
          "optional": true,
          "tag": "X",
          "values": []
        },
        {
          "description": " Y axis scale factor (RepRapFirmware 2.02 and earlier)",
          "label": "Ynnn",
          "optional": true,
          "tag": "Y",
          "values": []
        },
        {
          "description": " Z axis scale factor (RepRapFirmware 2.02 and earlier)",
          "label": "Znnn",
          "optional": true,
          "tag": "Z",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M667: Select CoreXY mode",
      "url": "https://reprap.org/wiki/G-code#M667:_Select_CoreXY_mode"
    }
  ],
  "M668": [
    {
      "brief": "Polynomial compensation is an experimental method to compensate for geometric distortion of a delta machine Z-plane. After the bed is compensated with the set of G30 points, there remains error. This method fits a 6th degree polynomial with independent origins for each order to the residual error data (using a simulated annealing technique on the host). The polynomial is communicated and controlled through M668. Because the polynomial takes many floating point operations to compute each point, the firmware builds a grid of values, and used bi-linear interpolation to adjust the actual Z-axis offset error estimate.\nFor the polynomial used, 40 parameters are specified. The I parameter allows the coefficients to be loaded a few at a time, which limits the size of the G-code string. The index starts with 1, not with 0.\nM668 Ix S[list of values] sets the polynomial parameters starting at index x, if index present and != 0.\nM668 R recomputes the grid based on the current parameters.\nM668 P[0|1] turns off or on the polynomial compensation.",
      "codes": [
        "M668"
      ],
      "id": "RepRap.M668[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M668: Set Z-offset compensations polynomial",
      "url": "https://reprap.org/wiki/G-code#M668:_Set_Z-offset_compensations_polynomial"
    }
  ],
  "M669": [
    {
      "brief": "",
      "codes": [
        "M669"
      ],
      "id": "RepRap.M669[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M669: Set kinematics type and kinematics parameters",
      "url": "https://reprap.org/wiki/G-code#M669:_Set_kinematics_type_and_kinematics_parameters"
    }
  ],
  "M670": [
    {
      "brief": "",
      "codes": [
        "M670"
      ],
      "id": "RepRap.M670[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M670: Set IO port bit mapping",
      "url": "https://reprap.org/wiki/G-code#M670:_Set_IO_port_bit_mapping"
    }
  ],
  "M671": [
    {
      "brief": "",
      "codes": [
        "M671"
      ],
      "id": "RepRap.M671[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M671: Define positions of Z leadscrews or bed leveling screws",
      "url": "https://reprap.org/wiki/G-code#M671:_Define_positions_of_Z_leadscrews_or_bed_leveling_screws"
    }
  ],
  "M672": [
    {
      "brief": "",
      "codes": [
        "M672"
      ],
      "id": "RepRap.M672[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M672: Program Z probe",
      "url": "https://reprap.org/wiki/G-code#M672:_Program_Z_probe"
    }
  ],
  "M673": [
    {
      "brief": "",
      "codes": [
        "M673"
      ],
      "id": "RepRap.M673[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M673: Align plane on rotary axis",
      "url": "https://reprap.org/wiki/G-code#M673:_Align_plane_on_rotary_axis"
    }
  ],
  "M674": [
    {
      "brief": "This code is intended to determine the Z center point of a workpiece that is mounted on a rotary axis. This code is yet to be implemented.",
      "codes": [
        "M674"
      ],
      "id": "RepRap.M674[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M674: Set Z to center point",
      "url": "https://reprap.org/wiki/G-code#M674:_Set_Z_to_center_point"
    }
  ],
  "M675": [
    {
      "brief": "",
      "codes": [
        "M675"
      ],
      "id": "RepRap.M675[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M675: Find center of cavity",
      "url": "https://reprap.org/wiki/G-code#M675:_Find_center_of_cavity"
    }
  ],
  "M7": [
    {
      "brief": "",
      "codes": [
        "M7"
      ],
      "id": "RepRap.M7[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M7: Mist Coolant On (CNC specific)",
      "url": "https://reprap.org/wiki/G-code#M7:_Mist_Coolant_On_.28CNC_specific.29"
    }
  ],
  "M70": [
    {
      "brief": "",
      "codes": [
        "M70"
      ],
      "id": "RepRap.M70[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M70: Display message",
      "url": "https://reprap.org/wiki/G-code#M70:_Display_message"
    }
  ],
  "M700": [
    {
      "brief": "",
      "codes": [
        "M700"
      ],
      "id": "RepRap.M700[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M700: Level plate",
      "url": "https://reprap.org/wiki/G-code#M700:_Level_plate"
    }
  ],
  "M701": [
    {
      "brief": "Initiate a filament load. This command can be used without any additional parameters.",
      "codes": [
        "M701"
      ],
      "id": "RepRap.M701[0]",
      "parameters": [
        {
          "description": " Name of  Filament to load, for example S\"PLA\" (RepRapFirmware/Buddy)",
          "label": "Snn",
          "optional": true,
          "tag": "S",
          "values": []
        },
        {
          "description": " Tool to load (Marlin/Prusa/Buddy)",
          "label": "Tnn",
          "optional": true,
          "tag": "T",
          "values": []
        },
        {
          "description": " Length to use for load (Marlin/Prusa/Buddy)",
          "label": "Lnn",
          "optional": true,
          "tag": "L",
          "values": []
        },
        {
          "description": " Z raise to perform (Marlin/Prusa/Buddy)",
          "label": "Znn",
          "optional": true,
          "tag": "Z",
          "values": []
        },
        {
          "description": " index of multi-material slot, zero-indexed (Buddy)",
          "label": "Pnn",
          "optional": true,
          "tag": "P",
          "values": []
        },
        {
          "description": " Extruder number, required for mixing extruder.Also extruder index such as on Prusa XL (for example, if using Prusa XL with 5 MMUs connected, both could be used in the form  M701 T4 P4 (Buddy)",
          "label": "Tnn",
          "optional": true,
          "tag": "T",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M701: Load filament",
      "url": "https://reprap.org/wiki/G-code#M701:_Load_filament"
    }
  ],
  "M702": [
    {
      "brief": "Initiate a filament unload. This command can be used without any additional parameters. In contrast to M701 this code is intended to unload the previously loaded filament from the selected tool.",
      "codes": [
        "M702"
      ],
      "id": "RepRap.M702[0]",
      "parameters": [
        {
          "description": " Tool to load (Marlin & Buddy)",
          "label": "Tnn",
          "optional": true,
          "tag": "T",
          "values": []
        },
        {
          "description": " Length to use for unload (Marlin & Prusa & Buddy Firmware)",
          "label": "Unn",
          "optional": true,
          "tag": "U",
          "values": []
        },
        {
          "description": " Z raise to perform (Marlin & Prusa * Buddy Firmware)",
          "label": "Znn",
          "optional": true,
          "tag": "Z",
          "values": []
        },
        {
          "description": " Preheat behavior: W'-1': default, no preheat; W0: preheat no return no cool down; W1: preheat with cool down option; W2: preheat with return option; W3: preheat with cool down and return options (Buddy)",
          "label": "Wnn",
          "optional": true,
          "tag": "W",
          "values": []
        },
        {
          "description": " Ask if the cooldown was successful",
          "label": "I",
          "optional": true,
          "tag": "I",
          "values": []
        },
        {
          "description": " Unload the (current) filament only if the MMU is used in Prusa Firmware till version 3.12.2",
          "label": "Cnn",
          "optional": true,
          "tag": "C",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M702: Unload filament",
      "url": "https://reprap.org/wiki/G-code#M702:_Unload_filament"
    }
  ],
  "M703": [
    {
      "brief": "# In RepRapFirmware this code is used to apply the configuration of a previously loaded filament (see M701). All it does is run /filaments/<loaded filament>/config.g which may contain codes to set parameters like extrusion factor, retraction distances and temperatures. If no filament is assigned to the current tool, this code will not generate a warning.\nIf the filaments feature is used, it is recommended to put this code into tpost*.g to ensure the right filament parameters are set. Supported in RepRapFirmware 2.02 and newer.",
      "codes": [
        "M703"
      ],
      "id": "RepRap.M703[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M703: Configure Filament",
      "url": "https://reprap.org/wiki/G-code#M703:_Configure_Filament"
    }
  ],
  "M704": [
    {
      "brief": "Preload filament to MMU can be used to manually load the filament into the MMU.\nThe MMU will engage the slot and turn the MMU idler pulley until the filament is pushed to the FINDA.\nA second unload/load check ensures that the filament is preloaded correctly to the MMU.",
      "codes": [
        "M704"
      ],
      "id": "RepRap.M704[0]",
      "parameters": [
        {
          "description": " Index of slot (zero based from 0 to 4)",
          "label": "Pnn",
          "optional": true,
          "tag": "P",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M704: Preload_to_MMU",
      "url": "https://reprap.org/wiki/G-code#M704:_Preload_to_MMU"
    }
  ],
  "M705": [
    {
      "brief": "Eject filament on MMU moves the selector away from the selected slot and pushes some mm of filament towards the front. This is useful to inspect the filament for indents and other issues.\nAttention: User interaction is needed to confirm on LCD or MMU button that the inspection, maintenance, ... is done! Printer WILL NOT accept any other gcode. ",
      "codes": [
        "M705"
      ],
      "id": "RepRap.M705[0]",
      "parameters": [
        {
          "description": " Index of slot (zero based from 0 to 4)",
          "label": "Pnn",
          "optional": true,
          "tag": "P",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M705: Eject filament",
      "url": "https://reprap.org/wiki/G-code#M705:_Eject_filament"
    }
  ],
  "M706": [
    {
      "brief": "Preload filament to MMU can be used to manually load the filament into the MMU.\nThe MMU will engage the slot and turn the MMU Idler pulley until the filament is pushed to the FINDA.\nA second unload/load check ensures that the filament is preloaded correctly to the MMU.",
      "codes": [
        "M706"
      ],
      "id": "RepRap.M706[0]",
      "parameters": [
        {
          "description": " Index of slot (zero based from 0 to 4)",
          "label": "Pnn",
          "optional": true,
          "tag": "P",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M706: Cut filament",
      "url": "https://reprap.org/wiki/G-code#M706:_Cut_filament"
    }
  ],
  "M707": [
    {
      "brief": "Reads the MMU register.",
      "codes": [
        "M707"
      ],
      "id": "RepRap.M707[0]",
      "parameters": [
        {
          "description": " Address of register in hexadecimal.",
          "label": "A0xnn",
          "optional": true,
          "tag": "A",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M707: Read from MMU register",
      "url": "https://reprap.org/wiki/G-code#M707:_Read_from_MMU_register"
    }
  ],
  "M708": [
    {
      "brief": "Write to the MMU register.",
      "codes": [
        "M708"
      ],
      "id": "RepRap.M708[0]",
      "parameters": [
        {
          "description": " Address of register in hexadecimal.",
          "label": "A0xnn",
          "optional": true,
          "tag": "A",
          "values": []
        },
        {
          "description": " Data to write (16-bit integer). Default value 0.",
          "label": "Xnnnn",
          "optional": true,
          "tag": "X",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M708: Write to MMU register",
      "url": "https://reprap.org/wiki/G-code#M708:_Write_to_MMU_register"
    }
  ],
  "M709": [
    {
      "brief": "The MK3S cannot not power off the MMU, but we can en- and disable the MMU and will be also stored in EEPROM.\nThe new state of the MMU is stored in printer's EEPROM - i.e. if you disable the MMU via M709, it will not be activated after the printer resets.",
      "codes": [
        "M709"
      ],
      "id": "RepRap.M709[0]",
      "parameters": [
        {
          "description": " Reset MMU (0:soft reset | 1:hardware reset | 42: erase MMU eeprom)",
          "label": "Xnnnn",
          "optional": true,
          "tag": "X",
          "values": []
        },
        {
          "description": " En-/disable the MMU (0:off | 1:on)",
          "label": "Snnnn",
          "optional": true,
          "tag": "S",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M709: MMU power & reset",
      "url": "https://reprap.org/wiki/G-code#M709:_MMU_power_.26_reset"
    }
  ],
  "M710": [
    {
      "brief": "",
      "codes": [
        "M710"
      ],
      "id": "RepRap.M710[0]",
      "parameters": [
        {
          "description": " Turn Auto Mode on or off.",
          "label": "A[bool]",
          "optional": true,
          "tag": "A",
          "values": []
        },
        {
          "description": " Set the Active Speed (0-255) used when motors are enabled.",
          "label": "Snnn",
          "optional": true,
          "tag": "S",
          "values": []
        },
        {
          "description": " Set the Idle Speed (0-255) used when motors are disabled.",
          "label": "Innn",
          "optional": true,
          "tag": "I",
          "values": []
        },
        {
          "description": " Set the Idle Duration (seconds) to keep the fan running after motors are disabled.",
          "label": "Dnnn",
          "optional": true,
          "tag": "D",
          "values": []
        },
        {
          "description": " Reset to defaults.",
          "label": "R",
          "optional": true,
          "tag": "R",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M710: Controller Fan settings",
      "url": "https://reprap.org/wiki/G-code#M710:_Controller_Fan_settings"
    },
    {
      "brief": "This command only exists in a defunct bq fork of Marlin Firmware.",
      "codes": [
        "M710"
      ],
      "id": "RepRap.M710[1]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M710: Erase the EEPROM and reset the board",
      "url": "https://reprap.org/wiki/G-code#M710:_Erase_the_EEPROM_and_reset_the_board"
    }
  ],
  "M72": [
    {
      "brief": "",
      "codes": [
        "M72"
      ],
      "id": "RepRap.M72[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M72: Play a tone or song",
      "url": "https://reprap.org/wiki/G-code#M72:_Play_a_tone_or_song"
    },
    {
      "brief": "Without any parameter get printer state\n:0 NotReady  Used by PrusaConnect\n:1 IsReady   Used by PrusaConnect\n:2 Idle\n:3 SD printing finished\n:4 Host printing finished\n:5 SD printing\n:6 Host printing",
      "codes": [
        "M72"
      ],
      "id": "RepRap.M72[1]",
      "parameters": [
        {
          "description": " Set printer state 0 = not_ready, 1 = ready",
          "label": "S",
          "optional": true,
          "tag": "S",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M72: Set/get Printer State",
      "url": "https://reprap.org/wiki/G-code#M72:_Set.2Fget_Printer_State"
    }
  ],
  "M73": [
    {
      "brief": "",
      "codes": [
        "M73"
      ],
      "id": "Klipper.M73[0]",
      "parameters": [
        {
          "description": "",
          "label": "P<percent>",
          "optional": false,
          "tag": "P",
          "values": []
        }
      ],
      "related": [],
      "source": "Klipper",
      "title": "Set build percentage",
      "url": "https://www.klipper3d.org/G-Codes.html#display_status"
    },
    {
      "brief": "",
      "codes": [
        "M73"
      ],
      "id": "RepRap.M73[0]",
      "parameters": [
        {
          "description": " Percent in normal mode",
          "label": "P",
          "optional": true,
          "tag": "P",
          "values": []
        },
        {
          "description": " Time remaining in normal mode (minutes)",
          "label": "R",
          "optional": true,
          "tag": "R",
          "values": []
        },
        {
          "description": " Percent in silent mode",
          "label": "Q",
          "optional": true,
          "tag": "Q",
          "values": []
        },
        {
          "description": " Time remaining in silent mode (minutes)",
          "label": "S",
          "optional": true,
          "tag": "S",
          "values": []
        },
        {
          "description": " Time to change/pause/user interaction in normal mode (minutes)",
          "label": "C",
          "optional": true,
          "tag": "C",
          "values": []
        },
        {
          "description": " Time to change/pause/user interaction in silent mode (minutes)",
          "label": "D",
          "optional": true,
          "tag": "D",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M73: Set/Get build percentage",
      "url": "https://reprap.org/wiki/G-code#M73:_Set.2FGet_build_percentage"
    }
  ],
  "M74": [
    {
      "brief": "",
      "codes": [
        "M74"
      ],
      "id": "RepRap.M74[0]",
      "parameters": [
        {
          "description": " Set the total mass in grams of everything that is currently on the bed.",
          "label": "W",
          "optional": true,
          "tag": "W",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M74: Set weight on print bed",
      "url": "https://reprap.org/wiki/G-code#M74:_Set_weight_on_print_bed"
    }
  ],
  "M75": [
    {
      "brief": "",
      "codes": [
        "M75"
      ],
      "id": "RepRap.M75[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M75: Start the print job timer",
      "url": "https://reprap.org/wiki/G-code#M75:_Start_the_print_job_timer"
    }
  ],
  "M750": [
    {
      "brief": "",
      "codes": [
        "M750"
      ],
      "id": "RepRap.M750[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M750: Enable 3D scanner extension",
      "url": "https://reprap.org/wiki/G-code#M750:_Enable_3D_scanner_extension"
    }
  ],
  "M751": [
    {
      "brief": "",
      "codes": [
        "M751"
      ],
      "id": "RepRap.M751[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M751: Register 3D scanner extension over USB",
      "url": "https://reprap.org/wiki/G-code#M751:_Register_3D_scanner_extension_over_USB"
    }
  ],
  "M752": [
    {
      "brief": "",
      "codes": [
        "M752"
      ],
      "id": "RepRap.M752[0]",
      "parameters": [
        {
          "description": ": Length/degrees of the scan",
          "label": "Snnn",
          "optional": true,
          "tag": "S",
          "values": []
        },
        {
          "description": ": Resolution (new in RRF 2.0) [optional, defaults to 100]",
          "label": "Rnnn",
          "optional": true,
          "tag": "R",
          "values": []
        },
        {
          "description": ": Scanner mode (new in RRF 2.0) [optional, 0=Linear (default), 1=Rotary]",
          "label": "Nnnn",
          "optional": true,
          "tag": "N",
          "values": []
        },
        {
          "description": ": Filename for the scan",
          "label": "Pnnn",
          "optional": true,
          "tag": "P",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M752: Start 3D scan",
      "url": "https://reprap.org/wiki/G-code#M752:_Start_3D_scan"
    }
  ],
  "M753": [
    {
      "brief": "",
      "codes": [
        "M753"
      ],
      "id": "RepRap.M753[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M753: Cancel current 3D scanner action",
      "url": "https://reprap.org/wiki/G-code#M753:_Cancel_current_3D_scanner_action"
    }
  ],
  "M754": [
    {
      "brief": "",
      "codes": [
        "M754"
      ],
      "id": "RepRap.M754[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M754: Calibrate 3D scanner",
      "url": "https://reprap.org/wiki/G-code#M754:_Calibrate_3D_scanner"
    }
  ],
  "M755": [
    {
      "brief": "",
      "codes": [
        "M755"
      ],
      "id": "RepRap.M755[0]",
      "parameters": [
        {
          "description": " Whether to turn on (> 0) or off (<= 0) the alignment feature",
          "label": "Pnnn",
          "optional": true,
          "tag": "P",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M755: Set alignment mode for 3D scanner",
      "url": "https://reprap.org/wiki/G-code#M755:_Set_alignment_mode_for_3D_scanner"
    }
  ],
  "M756": [
    {
      "brief": "",
      "codes": [
        "M756"
      ],
      "id": "RepRap.M756[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M756: Shutdown 3D scanner",
      "url": "https://reprap.org/wiki/G-code#M756:_Shutdown_3D_scanner"
    }
  ],
  "M76": [
    {
      "brief": "",
      "codes": [
        "M76"
      ],
      "id": "RepRap.M76[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M76: Pause the print job timer",
      "url": "https://reprap.org/wiki/G-code#M76:_Pause_the_print_job_timer"
    }
  ],
  "M77": [
    {
      "brief": "",
      "codes": [
        "M77"
      ],
      "id": "RepRap.M77[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M77: Stop the print job timer",
      "url": "https://reprap.org/wiki/G-code#M77:_Stop_the_print_job_timer"
    }
  ],
  "M78": [
    {
      "brief": "",
      "codes": [
        "M78"
      ],
      "id": "RepRap.M78[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M78: Show statistical information about the print jobs",
      "url": "https://reprap.org/wiki/G-code#M78:_Show_statistical_information_about_the_print_jobs"
    }
  ],
  "M79": [
    {
      "brief": "Start the printer-host enable keep-alive timer. While the timer has not expired, the printer will enable host specific features.",
      "codes": [
        "M79"
      ],
      "id": "RepRap.M79[0]",
      "parameters": [
        {
          "description": " Quoted string containing two characters e.g. \"PL\"",
          "label": "S",
          "optional": true,
          "tag": "S",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M79: Start host timer",
      "url": "https://reprap.org/wiki/G-code#M79:_Start_host_timer"
    }
  ],
  "M8": [
    {
      "brief": "",
      "codes": [
        "M8"
      ],
      "id": "RepRap.M8[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M8: Flood Coolant On (CNC specific)",
      "url": "https://reprap.org/wiki/G-code#M8:_Flood_Coolant_On_.28CNC_specific.29"
    }
  ],
  "M80": [
    {
      "brief": "",
      "codes": [
        "M80"
      ],
      "id": "RepRap.M80[0]",
      "parameters": [
        {
          "description": " (RepRapFirmware 3.4 and later only) Name of the pin used to control the power supply, default \"pson\"",
          "label": "C\"port_name\"",
          "optional": true,
          "tag": "C",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M80: ATX Power On",
      "url": "https://reprap.org/wiki/G-code#M80:_ATX_Power_On"
    }
  ],
  "M800": [
    {
      "brief": "1 only in bq-Marlin Firmware",
      "codes": [
        "M800"
      ],
      "id": "RepRap.M800[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M800: Fire start print procedure",
      "url": "https://reprap.org/wiki/G-code#M800:_Fire_start_print_procedure"
    }
  ],
  "M801": [
    {
      "brief": "1 only in bq-Marlin Firmware",
      "codes": [
        "M801"
      ],
      "id": "RepRap.M801[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M801: Fire end print procedure",
      "url": "https://reprap.org/wiki/G-code#M801:_Fire_end_print_procedure"
    }
  ],
  "M808": [
    {
      "brief": "The M808 L[count] command is used in a G-code file to set a Repeat Marker beginning at the start of the following line. For an SD print, the firmware will save a marker with the file's byte position and the count given by the L parameter. To set an infinite loop use L0. To terminate an infinite loop from the host, M808 K will cancel all current loops.\nThe M808 command (no parameters) will cause G-code processing to loop back to the previous Repeat Marker as many times as specified. Ideally, each instance of M808 L should have a corresponding M808.\nThe number of nested M808 L commands is limited to the depth set in the firmware. To enable this feature in Marlin, define GCODE_REPEAT_MARKERS. Hosts should look for Cap:REPEAT. At this time the feature only applies to printing direct from media and otherwise M808 is ignored, so host developers are free to come up with their own approach to these codes with no nesting limit and make it work with any old firmware.",
      "codes": [
        "M808"
      ],
      "id": "RepRap.M808[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M808: Set or Goto Repeat Marker",
      "url": "https://reprap.org/wiki/G-code#M808:_Set_or_Goto_Repeat_Marker"
    },
    {
      "brief": " \n M808 L         ; Set marker to repeat infinitely\n M300 P100 S440 ; Beep!\n M300 P10 S0    ; Silence\n M808           ; End marker\n M808 K         ; Sent from host to cancel the loop",
      "codes": [
        "M808"
      ],
      "id": "RepRap.M808[1]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M808 in Marlin 2.0.8",
      "url": "https://reprap.org/wiki/G-code#M808_in_Marlin_2.0.8"
    }
  ],
  "M81": [
    {
      "brief": "",
      "codes": [
        "M81"
      ],
      "id": "RepRap.M81[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M81: ATX Power Off",
      "url": "https://reprap.org/wiki/G-code#M81:_ATX_Power_Off"
    }
  ],
  "M810-M819": [
    {
      "brief": "Use the M810-M819 commands to set and execute 10 distinct G-code \u201cmacros.\u201d Any G-code following the command defines the macro. To run the macro just send M810-M819 by itself. \nMultiple commands must be separated by the pipe character (\u2018|\u2019). To run a defined macro type M810-M819 with no comments.\nThese macros do not persist after shutdown. They are intended to be defined and used within a print session.\nDefine the M815 macro to do some moves and make a beep:",
      "codes": [
        "M810-M819"
      ],
      "id": "RepRap.M810-M819[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M810-M819: Temporary G-code macros",
      "url": "https://reprap.org/wiki/G-code#M810-M819:_Temporary_G-code_macros"
    }
  ],
  "M82": [
    {
      "brief": "",
      "codes": [
        "M82"
      ],
      "id": "Klipper.M82[0]",
      "parameters": [],
      "related": [],
      "source": "Klipper",
      "title": "Force relative distances for extrusion",
      "url": "https://www.klipper3d.org/G-Codes.html#g-code-commands"
    },
    {
      "brief": "",
      "codes": [
        "M82"
      ],
      "id": "RepRap.M82[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M82: Set extruder to absolute mode",
      "url": "https://reprap.org/wiki/G-code#M82:_Set_extruder_to_absolute_mode"
    }
  ],
  "M820": [
    {
      "brief": "Send M820 to get a report of the macros defined by M810-M819.",
      "codes": [
        "M820"
      ],
      "id": "RepRap.M820[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M820: Report Temporary G-code macros",
      "url": "https://reprap.org/wiki/G-code#M820:_Report_Temporary_G-code_macros"
    }
  ],
  "M83": [
    {
      "brief": "",
      "codes": [
        "M83"
      ],
      "id": "Klipper.M83[0]",
      "parameters": [],
      "related": [],
      "source": "Klipper",
      "title": "Force relative distances for extrusion",
      "url": "https://www.klipper3d.org/G-Codes.html#g-code-commands"
    },
    {
      "brief": "",
      "codes": [
        "M83"
      ],
      "id": "RepRap.M83[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M83: Set extruder to relative mode",
      "url": "https://reprap.org/wiki/G-code#M83:_Set_extruder_to_relative_mode"
    }
  ],
  "M84": [
    {
      "brief": "",
      "codes": [
        "M84"
      ],
      "id": "Klipper.M84[0]",
      "parameters": [],
      "related": [],
      "source": "Klipper",
      "title": "Turn off motors",
      "url": "https://www.klipper3d.org/G-Codes.html#g-code-commands"
    },
    {
      "brief": "",
      "codes": [
        "M84"
      ],
      "id": "RepRap.M84[0]",
      "parameters": [
        {
          "description": " Reset flags",
          "label": "Innn",
          "optional": true,
          "tag": "I",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M84: Stop idle hold",
      "url": "https://reprap.org/wiki/G-code#M84:_Stop_idle_hold"
    }
  ],
  "M85": [
    {
      "brief": "",
      "codes": [
        "M85"
      ],
      "id": "RepRap.M85[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M85: Set Inactivity Shutdown Timer",
      "url": "https://reprap.org/wiki/G-code#M85:_Set_Inactivity_Shutdown_Timer"
    }
  ],
  "M850": [
    {
      "brief": "Get and Set Sheet parameters",
      "codes": [
        "M850"
      ],
      "id": "RepRap.M850[0]",
      "parameters": [
        {
          "description": " Sheet id [0-7]",
          "label": "S",
          "optional": true,
          "tag": "S",
          "values": []
        },
        {
          "description": " Z offset",
          "label": "Z",
          "optional": true,
          "tag": "Z",
          "values": []
        },
        {
          "description": " Label [aA-zZ, 0-9 max 7 chars]",
          "label": "L",
          "optional": true,
          "tag": "L",
          "values": []
        },
        {
          "description": " Bed temp",
          "label": "B",
          "optional": true,
          "tag": "B",
          "values": []
        },
        {
          "description": " PINDA temp",
          "label": "P",
          "optional": true,
          "tag": "P",
          "values": []
        },
        {
          "description": " Active [0|1]",
          "label": "A",
          "optional": true,
          "tag": "A",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M850: Sheet parameters",
      "url": "https://reprap.org/wiki/G-code#M850:_Sheet_parameters"
    }
  ],
  "M851": [
    {
      "brief": "Sets the Z-probe Z offset. This offset is used to determine the actual Z position of the nozzle when using a probe to home Z with G28. This value may also be used by G29 to apply correction to the Z position.\nThis value represents the distance from nozzle to the bed surface at the point where the probe is triggered. This value will be negative for typical switch probes, inductive probes, and setups where the nozzle makes a circuit with a raised metal contact. This setting will be greater than zero on machines where the nozzle itself is used as the probe, pressing down on the bed to press a switch (this is a common setup on Delta machines).\nThis setting is saved in the EEPROM by M500 and restored by M501. The default (as reset by M502) is set by the Z_PROBE_OFFSET_FROM_EXTRUDER setting in Configuration.h.\nNote that in Marlin 1.1.0 and later M851 sets the value literally as given, while Marlin 1.0.2 negates the absolute value.\nThe examples below will set the Z-probe Z offset to -4\u00a0mm (below the nozzle):",
      "codes": [
        "M851"
      ],
      "id": "RepRap.M851[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M851: Set Z-Probe Offset",
      "url": "https://reprap.org/wiki/G-code#M851:_Set_Z-Probe_Offset"
    },
    {
      "brief": " M851 Z4 ; Set the Z probe offset to -4",
      "codes": [
        "M851"
      ],
      "id": "RepRap.M851[1]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M851 in Marlin 1.0.2",
      "url": "https://reprap.org/wiki/G-code#M851_in_Marlin_1.0.2"
    },
    {
      "brief": " M851 Z-4 ; Set the Z probe offset to -4",
      "codes": [
        "M851"
      ],
      "id": "RepRap.M851[2]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M851 in Marlin 1.1.0",
      "url": "https://reprap.org/wiki/G-code#M851_in_Marlin_1.1.0"
    },
    {
      "brief": " M851 X-22 Y3 Z-4 ; Set the probe XYZ offsets",
      "codes": [
        "M851"
      ],
      "id": "RepRap.M851[3]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M851 in Marlin 2.0.0",
      "url": "https://reprap.org/wiki/G-code#M851_in_Marlin_2.0.0"
    },
    {
      "brief": " M851 X2 Y-5 Z-4 ; Set the probe offset to X=2, Y=-5 and Z=-4",
      "codes": [
        "M851"
      ],
      "id": "RepRap.M851[4]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M851 in MK4duo 4.3.25",
      "url": "https://reprap.org/wiki/G-code#M851_in_MK4duo_4.3.25"
    },
    {
      "brief": "M851 Znn is implemented for backwards compatibility with other firmwares. It sets the Z probe trigger in the same way as G31 Z-nn (note the sign reversal). It also flags the Z-probe G31 parameters as to be saved in config-override.g if the M500 command is used.",
      "codes": [
        "M851"
      ],
      "id": "RepRap.M851[5]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M851 in RepRapFirmware 2.02 and later",
      "url": "https://reprap.org/wiki/G-code#M851_in_RepRapFirmware_2.02_and_later"
    }
  ],
  "M855": [
    {
      "brief": "",
      "codes": [
        "M855"
      ],
      "id": "RepRap.M855[0]",
      "parameters": [
        {
          "description": " Sets X axis length",
          "label": "Xnnnn",
          "optional": true,
          "tag": "X",
          "values": []
        },
        {
          "description": " Sets Y axis length",
          "label": "Ynnnn",
          "optional": true,
          "tag": "Y",
          "values": []
        },
        {
          "description": " Sets Z axis length",
          "label": "Znnnn",
          "optional": true,
          "tag": "Z",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M855 Set Axis Length",
      "url": "https://reprap.org/wiki/G-code#M855_Set_Axis_Length"
    }
  ],
  "M86": [
    {
      "brief": "",
      "codes": [
        "M86"
      ],
      "id": "RepRap.M86[0]",
      "parameters": [
        {
          "description": " Seconds",
          "label": "S",
          "optional": true,
          "tag": "S",
          "values": []
        },
        {
          "description": " Trigger Temperature (Marlin)",
          "label": "T",
          "optional": true,
          "tag": "T",
          "values": []
        },
        {
          "description": " Extruder Idle Temperature (Marlin)",
          "label": "E",
          "optional": true,
          "tag": "E",
          "values": []
        },
        {
          "description": " Bed Idle Temperature (Marlin)",
          "label": "B",
          "optional": true,
          "tag": "B",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M86: Set Safety Timeout",
      "url": "https://reprap.org/wiki/G-code#M86:_Set_Safety_Timeout"
    }
  ],
  "M860": [
    {
      "brief": "",
      "codes": [
        "M860"
      ],
      "id": "RepRap.M860[0]",
      "parameters": [
        {
          "description": " Target temperature",
          "label": "Snnnn",
          "optional": true,
          "tag": "S",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M860 Wait for Probe Temperature",
      "url": "https://reprap.org/wiki/G-code#M860_Wait_for_Probe_Temperature"
    }
  ],
  "M861": [
    {
      "brief": "",
      "codes": [
        "M861"
      ],
      "id": "RepRap.M861[0]",
      "parameters": [
        {
          "description": " Print current EEPROM offset values",
          "label": "?",
          "optional": true,
          "tag": "?",
          "values": []
        },
        {
          "description": " Set factory default values",
          "label": "!",
          "optional": true,
          "tag": "!",
          "values": []
        },
        {
          "description": " Set all values to 0 (effectively disabling PINDA temperature compensation)",
          "label": "Z",
          "optional": true,
          "tag": "Z",
          "values": []
        },
        {
          "description": " Microsteps",
          "label": "S",
          "optional": true,
          "tag": "S",
          "values": []
        },
        {
          "description": " Table index",
          "label": "I",
          "optional": true,
          "tag": "I",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M861 Set Probe Thermal Compensation",
      "url": "https://reprap.org/wiki/G-code#M861_Set_Probe_Thermal_Compensation"
    }
  ],
  "M862": [
    {
      "brief": "Checks the parameters of the printer and gcode and performs compatibility check",
      "codes": [
        "M862"
      ],
      "id": "RepRap.M862[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M862: Print checking",
      "url": "https://reprap.org/wiki/G-code#M862:_Print_checking"
    }
  ],
  "M862.1": [
    {
      "brief": "",
      "codes": [
        "M862.1"
      ],
      "id": "RepRap.M862.1[0]",
      "parameters": [
        {
          "description": " nnnn = Nozzle diameter 0.25 /0.40 /0.60",
          "label": "Pnnnn",
          "optional": true,
          "tag": "P",
          "values": []
        },
        {
          "description": " Current nozzle diameter",
          "label": "Q",
          "optional": true,
          "tag": "Q",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M862.1: Check nozzle diameter",
      "url": "https://reprap.org/wiki/G-code#M862.1:_Check_nozzle_diameter"
    }
  ],
  "M862.2": [
    {
      "brief": "",
      "codes": [
        "M862.2"
      ],
      "id": "RepRap.M862.2[0]",
      "parameters": [
        {
          "description": " nnnn = Prusa model",
          "label": "Pnnnn",
          "optional": true,
          "tag": "P",
          "values": []
        },
        {
          "description": " Current model",
          "label": "Q",
          "optional": true,
          "tag": "Q",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M862.2: Check model code",
      "url": "https://reprap.org/wiki/G-code#M862.2:_Check_model_code"
    }
  ],
  "M862.3": [
    {
      "brief": "",
      "codes": [
        "M862.3"
      ],
      "id": "RepRap.M862.3[0]",
      "parameters": [
        {
          "description": " nnnn = Prusa model name",
          "label": "P\"nnnn\"",
          "optional": true,
          "tag": "P",
          "values": []
        },
        {
          "description": " Current model name",
          "label": "Q",
          "optional": true,
          "tag": "Q",
          "values": []
        },
        {
          "description": "",
          "label": "M862.3 P \"MK3S\"",
          "optional": true,
          "tag": "M",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M862.3: Model name",
      "url": "https://reprap.org/wiki/G-code#M862.3:_Model_name"
    }
  ],
  "M862.4": [
    {
      "brief": "",
      "codes": [
        "M862.4"
      ],
      "id": "RepRap.M862.4[0]",
      "parameters": [
        {
          "description": " nnnn = Prusa firmware version",
          "label": "Pnnnn",
          "optional": true,
          "tag": "P",
          "values": []
        },
        {
          "description": " Current firmware version",
          "label": "Q",
          "optional": true,
          "tag": "Q",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M862.4: Firmware version",
      "url": "https://reprap.org/wiki/G-code#M862.4:_Firmware_version"
    }
  ],
  "M862.5": [
    {
      "brief": "",
      "codes": [
        "M862.5"
      ],
      "id": "RepRap.M862.5[0]",
      "parameters": [
        {
          "description": " nnnn = Gcode level",
          "label": "Pnnnn",
          "optional": true,
          "tag": "P",
          "values": []
        },
        {
          "description": " Current Gcode level",
          "label": "Q",
          "optional": true,
          "tag": "Q",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M862.5: Gcode level",
      "url": "https://reprap.org/wiki/G-code#M862.5:_Gcode_level"
    }
  ],
  "M862.6": [
    {
      "brief": "",
      "codes": [
        "M862.6"
      ],
      "id": "RepRap.M862.6[0]",
      "parameters": [
        {
          "description": " cccc = Firmware Features",
          "label": "P\"cccc\"",
          "optional": true,
          "tag": "P",
          "values": []
        },
        {
          "description": " Current Firmware Features",
          "label": "Q",
          "optional": true,
          "tag": "Q",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M862.6: Firmware features",
      "url": "https://reprap.org/wiki/G-code#M862.6:_Firmware_features"
    }
  ],
  "M863": [
    {
      "brief": "",
      "codes": [
        "M863"
      ],
      "id": "RepRap.M863[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M863: Tool Remapping",
      "url": "https://reprap.org/wiki/G-code#M863:_Tool_Remapping"
    }
  ],
  "M87": [
    {
      "brief": "",
      "codes": [
        "M87"
      ],
      "id": "RepRap.M87[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M87: Cancel Safety Timer",
      "url": "https://reprap.org/wiki/G-code#M87:_Cancel_Safety_Timer"
    }
  ],
  "M870": [
    {
      "brief": "M870 Opens or closes the automatic chamber vent, such as on the Prusa Core One+ and Core One L.",
      "codes": [
        "M870"
      ],
      "id": "RepRap.M870[0]",
      "parameters": [
        {
          "description": " Open the vent",
          "label": "O",
          "optional": true,
          "tag": "O",
          "values": []
        },
        {
          "description": " Close the vent",
          "label": "C",
          "optional": true,
          "tag": "C",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M870: Open/Close Automatic Chamber Vent",
      "url": "https://reprap.org/wiki/G-code#M870:_Open.2FClose_Automatic_Chamber_Vent"
    }
  ],
  "M871": [
    {
      "brief": "M871 allows you to modify the Z adjustments corresponding to temperatures.",
      "codes": [
        "M871"
      ],
      "id": "RepRap.M871[0]",
      "parameters": [
        {
          "description": " Set the Z adjustment for bed temperature",
          "label": "B",
          "optional": true,
          "tag": "B",
          "values": []
        },
        {
          "description": " Set the Z adjustment for probe temperature",
          "label": "P",
          "optional": true,
          "tag": "P",
          "values": []
        },
        {
          "description": " Set the Z adjustment for extruder temperature",
          "label": "E",
          "optional": true,
          "tag": "E",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M871: PTC Configuration",
      "url": "https://reprap.org/wiki/G-code#M871:_PTC_Configuration"
    }
  ],
  "M876": [
    {
      "brief": "",
      "codes": [
        "M876"
      ],
      "id": "RepRap.M876[0]",
      "parameters": [
        {
          "description": " signal support for dialog creation on the host = 1, disable = 0",
          "label": "Pnnn",
          "optional": true,
          "tag": "P",
          "values": []
        },
        {
          "description": " select dialog option nnn (0 based)",
          "label": "Snnn",
          "optional": true,
          "tag": "S",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M876: Dialog handling",
      "url": "https://reprap.org/wiki/G-code#M876:_Dialog_handling"
    }
  ],
  "M890": [
    {
      "brief": "",
      "codes": [
        "M890"
      ],
      "id": "RepRap.M890[0]",
      "parameters": [
        {
          "description": " select 1 - 5 User Gcode defined in configuration.",
          "label": "Snnn",
          "optional": true,
          "tag": "S",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M890 Run User Gcode",
      "url": "https://reprap.org/wiki/G-code#M890_Run_User_Gcode"
    }
  ],
  "M9": [
    {
      "brief": "",
      "codes": [
        "M9"
      ],
      "id": "RepRap.M9[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M9: Coolant Off (CNC specific)",
      "url": "https://reprap.org/wiki/G-code#M9:_Coolant_Off_.28CNC_specific.29"
    }
  ],
  "M900": [
    {
      "brief": "Sets the advance extrusion factors for Linear Advance. If any of the R, W, H, or D parameters are set to zero the ratio will be computed dynamically during printing.",
      "codes": [
        "M900"
      ],
      "id": "RepRap.M900[0]",
      "parameters": [
        {
          "description": " Advance K factor",
          "label": "K[factor]",
          "optional": true,
          "tag": "K",
          "values": []
        },
        {
          "description": " Set ratio directly (overrides WH/D)",
          "label": "R[ratio]",
          "optional": true,
          "tag": "R",
          "values": []
        },
        {
          "description": " H[height] D[diam] Set ratio from WH/D",
          "label": "W[width]",
          "optional": true,
          "tag": "W",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M900: Set Linear Advance Scaling Factors",
      "url": "https://reprap.org/wiki/G-code#M900:_Set_Linear_Advance_Scaling_Factors"
    }
  ],
  "M905": [
    {
      "brief": "",
      "codes": [
        "M905"
      ],
      "id": "RepRap.M905[0]",
      "parameters": [
        {
          "description": " Set current date in the format YYYY-MM-DD",
          "label": "Pnnn",
          "optional": true,
          "tag": "P",
          "values": []
        },
        {
          "description": " Set current time in the format HH:MM:SS    ",
          "label": "Snnn",
          "optional": true,
          "tag": "S",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M905: Set local date and time",
      "url": "https://reprap.org/wiki/G-code#M905:_Set_local_date_and_time"
    }
  ],
  "M906": [
    {
      "brief": "Set the currents to send to the stepper motors for each axis. The values are the peak current per phase in milliamps (mA).",
      "codes": [
        "M906"
      ],
      "id": "RepRap.M906[0]",
      "parameters": [
        {
          "description": " X drive motor current",
          "label": "X[current]",
          "optional": true,
          "tag": "X",
          "values": []
        },
        {
          "description": " Y drive motor current",
          "label": "Y[current]",
          "optional": true,
          "tag": "Y",
          "values": []
        },
        {
          "description": " Z drive motor current",
          "label": "Z[current]",
          "optional": true,
          "tag": "Z",
          "values": []
        },
        {
          "description": " E drive(s) motor current(s)",
          "label": "E[current]",
          "optional": true,
          "tag": "E",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M906: Set motor currents",
      "url": "https://reprap.org/wiki/G-code#M906:_Set_motor_currents"
    }
  ],
  "M907": [
    {
      "brief": "Set digital trimpot motor current using axis codes (X, Y, Z, E, B, S). In Repetier, it sets the current in Percent. In Redeem, it sets the current in Amps (whereas M906 uses milliamps).\n----\nDifferences with Druid Firmware1 ",
      "codes": [
        "M907"
      ],
      "id": "RepRap.M907[0]",
      "parameters": [
        {
          "description": " Set X stepper current",
          "label": "M907 Xnnn",
          "optional": true,
          "tag": "M",
          "values": []
        },
        {
          "description": " Set Y stepper current",
          "label": "M907 Ynnn",
          "optional": true,
          "tag": "M",
          "values": []
        },
        {
          "description": " Set Z stepper current",
          "label": "M907 Znnn",
          "optional": true,
          "tag": "M",
          "values": []
        },
        {
          "description": " Set E0 stepper current",
          "label": "M907 Annn",
          "optional": true,
          "tag": "M",
          "values": []
        },
        {
          "description": " Set E1 stepper current",
          "label": "M907 Bnnn",
          "optional": true,
          "tag": "M",
          "values": []
        },
        {
          "description": " Set Idle current % (see note )",
          "label": "M907 Innn",
          "optional": true,
          "tag": "M",
          "values": []
        },
        {
          "description": " Reset all values to Firmware default",
          "label": "M907 S",
          "optional": true,
          "tag": "M",
          "values": []
        },
        {
          "description": " Report all values (X,Y,Z,A,B) in mA, and idle (I) as %",
          "label": "M907",
          "optional": true,
          "tag": "M",
          "values": []
        },
        {
          "description": " --> Unit is Amps (0.10 A ... 2.50 A)",
          "label": " 0.10 ... 2.50 ",
          "optional": true,
          "tag": " ",
          "values": []
        },
        {
          "description": " --> Unit is Percentage (20 % ... 200 %) of nominal values set in Druid Firmware ",
          "label": "  20  ... 200  ",
          "optional": true,
          "tag": " ",
          "values": []
        },
        {
          "description": " --> Unit is milliamps (250 mA ... 2500 mA)",
          "label": " 250  ... 2500 ",
          "optional": true,
          "tag": " ",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M907: Set digital trimpot motor current",
      "url": "https://reprap.org/wiki/G-code#M907:_Set_digital_trimpot_motor_current"
    }
  ],
  "M908": [
    {
      "brief": "M908 P<pin> S<current>",
      "codes": [
        "M908"
      ],
      "id": "RepRap.M908[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M908: Control digital trimpot directly",
      "url": "https://reprap.org/wiki/G-code#M908:_Control_digital_trimpot_directly"
    }
  ],
  "M909": [
    {
      "brief": "",
      "codes": [
        "M909"
      ],
      "id": "RepRap.M909[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M909: Set microstepping",
      "url": "https://reprap.org/wiki/G-code#M909:_Set_microstepping"
    }
  ],
  "M910": [
    {
      "brief": "",
      "codes": [
        "M910"
      ],
      "id": "RepRap.M910[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M910: Set decay mode",
      "url": "https://reprap.org/wiki/G-code#M910:_Set_decay_mode"
    },
    {
      "brief": ":Not active in default, only if TMC2130_SERVICE_CODES_M910_M918 is defined in source code.",
      "codes": [
        "M910"
      ],
      "id": "RepRap.M910[1]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M910: TMC2130 init",
      "url": "https://reprap.org/wiki/G-code#M910:_TMC2130_init"
    }
  ],
  "M911": [
    {
      "brief": "",
      "codes": [
        "M911"
      ],
      "id": "RepRap.M911[0]",
      "parameters": [
        {
          "description": " Auto save threshold in volts. The print will be stopped automatically and resume parameters saved if the voltage falls below this value. Set to around 1V to 2V lower than the voltage that appears at the Duet VIN terminals at full load. A negative or zero value disables auto save.",
          "label": "Saaa",
          "optional": true,
          "tag": "S",
          "values": []
        },
        {
          "description": " Resume threshold in volts. Must be greater than  the auto save voltage. Set to a high value to disable auto resume.",
          "label": "Raaa",
          "optional": true,
          "tag": "R",
          "values": []
        },
        {
          "description": " G-Code commands to run when the print is stopped.",
          "label": "P\"command string\"",
          "optional": true,
          "tag": "P",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M911: Configure auto save on loss of power (\"power panic\")",
      "url": "https://reprap.org/wiki/G-code#M911:_Configure_auto_save_on_loss_of_power_.28.22power_panic.22.29"
    },
    {
      "brief": ":Not active in default, only if TMC2130_SERVICE_CODES_M910_M918 is defined in source code.",
      "codes": [
        "M911"
      ],
      "id": "RepRap.M911[1]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M911: Set TMC2130 holding currents",
      "url": "https://reprap.org/wiki/G-code#M911:_Set_TMC2130_holding_currents"
    },
    {
      "brief": "(Does not apply to STANDALONE stepper drivers.)\nReport TMC stepper driver Overtemperature Pre-Warn flag. This flag is held by the TMCStepper library, persisting until cleared by M912.",
      "codes": [
        "M911"
      ],
      "id": "RepRap.M911[2]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M911: Report TMC Overtemperature Pre-Warn",
      "url": "https://reprap.org/wiki/G-code#M911:_Report_TMC_Overtemperature_Pre-Warn"
    }
  ],
  "M912": [
    {
      "brief": "",
      "codes": [
        "M912"
      ],
      "id": "RepRap.M912[0]",
      "parameters": [
        {
          "description": " Temperature monitor channel, default 0",
          "label": "Pnnn",
          "optional": true,
          "tag": "P",
          "values": []
        },
        {
          "description": " Value to be added to the temperature reading in degC",
          "label": "Snnn",
          "optional": true,
          "tag": "S",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M912: Set electronics temperature monitor adjustment",
      "url": "https://reprap.org/wiki/G-code#M912:_Set_electronics_temperature_monitor_adjustment"
    },
    {
      "brief": ":Not active in default, only if TMC2130_SERVICE_CODES_M910_M918 is defined in source code.",
      "codes": [
        "M912"
      ],
      "id": "RepRap.M912[1]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M912: Set TMC2130 running currents",
      "url": "https://reprap.org/wiki/G-code#M912:_Set_TMC2130_running_currents"
    },
    {
      "brief": "(Does not apply to STANDALONE stepper drivers.)\nClear TMC stepper driver Overtemperature Pre-Warn flags held by the TMCStepper library. Specify one or more axes \"by name\" using parameters and values. If no axes are given, clear all pre-warn flags. Report the current state of these flags with M911.",
      "codes": [
        "M912"
      ],
      "id": "RepRap.M912[2]",
      "parameters": [
        {
          "description": " Flags for axes to clear. Include an index to specify just one axis stepper driver.",
          "label": "X[index], Y[index], ...",
          "optional": true,
          "tag": "X",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M912: Clear TMC Overtemperature Pre-Warn",
      "url": "https://reprap.org/wiki/G-code#M912:_Clear_TMC_Overtemperature_Pre-Warn"
    }
  ],
  "M913": [
    {
      "brief": "",
      "codes": [
        "M913"
      ],
      "id": "RepRap.M913[0]",
      "parameters": [
        {
          "description": " Percentage of normal current to use for the specified axis or extruder motor(s)",
          "label": "X, Y, Z, E",
          "optional": true,
          "tag": "X",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M913: Set motor percentage of normal current",
      "url": "https://reprap.org/wiki/G-code#M913:_Set_motor_percentage_of_normal_current"
    },
    {
      "brief": "",
      "codes": [
        "M913"
      ],
      "id": "RepRap.M913[1]",
      "parameters": [
        {
          "description": " Provide threshold values for one or more axes",
          "label": "X Y Z A B C U V W",
          "optional": true,
          "tag": "X",
          "values": []
        },
        {
          "description": " One-based index for multi-stepper axes, if only one stepper in the axis should be modified (Default: change all)",
          "label": "I",
          "optional": true,
          "tag": "I",
          "values": []
        },
        {
          "description": " Provide a threshold value for one or more extruders / tools",
          "label": "E",
          "optional": true,
          "tag": "E",
          "values": []
        },
        {
          "description": " Zero-based index of the extruder / tool, if only one should be modified (Default: change all)",
          "label": "T",
          "optional": true,
          "tag": "T",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M913: Set Hybrid (PWM) Threshold",
      "url": "https://reprap.org/wiki/G-code#M913:_Set_Hybrid_.28PWM.29_Threshold"
    },
    {
      "brief": ":Not active in default, only if TMC2130_SERVICE_CODES_M910_M918 is defined in source code.",
      "codes": [
        "M913"
      ],
      "id": "RepRap.M913[2]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M913: Print TMC2130 currents",
      "url": "https://reprap.org/wiki/G-code#M913:_Print_TMC2130_currents"
    }
  ],
  "M914": [
    {
      "brief": "",
      "codes": [
        "M914"
      ],
      "id": "RepRap.M914[0]",
      "parameters": [
        {
          "description": " Expansion voltage signal level, must be 3 or 5",
          "label": "S",
          "optional": true,
          "tag": "S",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M914: Set/Get Expansion Voltage Level Translator",
      "url": "https://reprap.org/wiki/G-code#M914:_Set.2FGet_Expansion_Voltage_Level_Translator"
    },
    {
      "brief": "Updates EEPROM only if \"P\" is given, otherwise temporary (lasts until reset or motor idle timeout)",
      "codes": [
        "M914"
      ],
      "id": "RepRap.M914[1]",
      "parameters": [
        {
          "description": " Make the mode change permanent (write to EEPROM)",
          "label": "P",
          "optional": true,
          "tag": "P",
          "values": []
        },
        {
          "description": " Revert to EEPROM value",
          "label": "R",
          "optional": true,
          "tag": "R",
          "values": []
        },
        {
          "description": " Print effective silent/normal status. (Does not report override)",
          "label": "Q",
          "optional": true,
          "tag": "Q",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M914: Set TMC2130 normal mode",
      "url": "https://reprap.org/wiki/G-code#M914:_Set_TMC2130_normal_mode"
    },
    {
      "brief": "",
      "codes": [
        "M914"
      ],
      "id": "RepRap.M914[2]",
      "parameters": [
        {
          "description": " Provide current values for one or more axes",
          "label": "X Y Z A B C U V W",
          "optional": true,
          "tag": "X",
          "values": []
        },
        {
          "description": " One-based index for multi-stepper axes, if only one stepper in the axis should be modified (default: change all)",
          "label": "I",
          "optional": true,
          "tag": "I",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M914: Set StallGuard sensitivity (Homing Threshold)",
      "url": "https://reprap.org/wiki/G-code#M914:_Set_StallGuard_sensitivity_.28Homing_Threshold.29"
    }
  ],
  "M915": [
    {
      "brief": "",
      "codes": [
        "M915"
      ],
      "id": "RepRap.M915[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M915: Configure motor stall detection",
      "url": "https://reprap.org/wiki/G-code#M915:_Configure_motor_stall_detection"
    },
    {
      "brief": "Updates EEPROM only if \"P\" is given, otherwise temporary (lasts until reset or motor idle timeout)",
      "codes": [
        "M915"
      ],
      "id": "RepRap.M915[1]",
      "parameters": [
        {
          "description": " Make the mode change permanent (write to EEPROM)",
          "label": "P",
          "optional": true,
          "tag": "P",
          "values": []
        },
        {
          "description": " Revert to EEPROM value",
          "label": "R",
          "optional": true,
          "tag": "R",
          "values": []
        },
        {
          "description": " Print effective silent/normal status. (Does not report override)",
          "label": "P",
          "optional": true,
          "tag": "P",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M915: Set TMC2130 silent mode",
      "url": "https://reprap.org/wiki/G-code#M915:_Set_TMC2130_silent_mode"
    }
  ],
  "M916": [
    {
      "brief": "",
      "codes": [
        "M916"
      ],
      "id": "RepRap.M916[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M916: Resume print after power failure",
      "url": "https://reprap.org/wiki/G-code#M916:_Resume_print_after_power_failure"
    },
    {
      "brief": ":Not active in default, only if TMC2130_SERVICE_CODES_M910_M918 is defined in source code.",
      "codes": [
        "M916"
      ],
      "id": "RepRap.M916[1]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M916: Set TMC2130 Stallguard sensitivity threshold",
      "url": "https://reprap.org/wiki/G-code#M916:_Set_TMC2130_Stallguard_sensitivity_threshold"
    }
  ],
  "M917": [
    {
      "brief": "",
      "codes": [
        "M917"
      ],
      "id": "RepRap.M917[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M917: Set motor standstill current reduction",
      "url": "https://reprap.org/wiki/G-code#M917:_Set_motor_standstill_current_reduction"
    },
    {
      "brief": ":Not active in default, only if TMC2130_SERVICE_CODES_M910_M918 is defined in source code.",
      "codes": [
        "M917"
      ],
      "id": "RepRap.M917[1]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M917: Set TMC2130 PWM amplitude offset (pwm_ampl)",
      "url": "https://reprap.org/wiki/G-code#M917:_Set_TMC2130_PWM_amplitude_offset_.28pwm_ampl.29"
    }
  ],
  "M918": [
    {
      "brief": "This command is used to tell RepRapFirmware about a directly-connected dumb LCD or similar display.",
      "codes": [
        "M918"
      ],
      "id": "RepRap.M918[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M918: Configure direct-connect display",
      "url": "https://reprap.org/wiki/G-code#M918:_Configure_direct-connect_display"
    },
    {
      "brief": ":Not active in default, only if TMC2130_SERVICE_CODES_M910_M918 is defined in source code.",
      "codes": [
        "M918"
      ],
      "id": "RepRap.M918[1]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M918: Set TMC2130 PWM amplitude gradient (pwm_grad)",
      "url": "https://reprap.org/wiki/G-code#M918:_Set_TMC2130_PWM_amplitude_gradient_.28pwm_grad.29"
    }
  ],
  "M919": [
    {
      "brief": "(Does not apply to STANDALONE stepper drivers.)\nSet or report Chopper Times for all Trinamic stepper drivers. Refer to Marlin configurations, the TMCStepper library, and Trinamic datasheets for information on how these values work.\nSend M919 with no parameters report Chopper Times for all axes.",
      "codes": [
        "M919"
      ],
      "id": "RepRap.M919[0]",
      "parameters": [
        {
          "description": " Flags for all axis steppers that will be set",
          "label": "X Y Z A B C U V W",
          "optional": true,
          "tag": "X",
          "values": []
        },
        {
          "description": " Zero-based index for multi-stepper axes (I0 for X1, Y1 ; I1 for X2, Y2 ; etc.). Omit to apply to all axis steppers.",
          "label": "I[index]",
          "optional": true,
          "tag": "I",
          "values": []
        },
        {
          "description": " Zero-based extruder/tool index. Omit for all extruders.",
          "label": "T[index]",
          "optional": true,
          "tag": "T",
          "values": []
        },
        {
          "description": " Time-off value (1..15)",
          "label": "O",
          "optional": true,
          "tag": "O",
          "values": []
        },
        {
          "description": " Hysteresis Start (1..8)",
          "label": "S",
          "optional": true,
          "tag": "S",
          "values": []
        },
        {
          "description": " Hysteresis End (-3..12)",
          "label": "P",
          "optional": true,
          "tag": "P",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M919: TMC Chopper Time",
      "url": "https://reprap.org/wiki/G-code#M919:_TMC_Chopper_Time"
    }
  ],
  "M92": [
    {
      "brief": "",
      "codes": [
        "M92"
      ],
      "id": "RepRap.M92[0]",
      "parameters": [
        {
          "description": " Steps per unit for the X drive",
          "label": "Xnnn",
          "optional": true,
          "tag": "X",
          "values": []
        },
        {
          "description": " Steps per unit for the Y drive",
          "label": "Ynnn",
          "optional": true,
          "tag": "Y",
          "values": []
        },
        {
          "description": " Steps per unit for the Z drive",
          "label": "Znnn",
          "optional": true,
          "tag": "Z",
          "values": []
        },
        {
          "description": " Steps per unit for the extruder drive(s)",
          "label": "Ennn",
          "optional": true,
          "tag": "E",
          "values": []
        },
        {
          "description": " Defines in which microstepping the above steps per unit are given. If omitted it will use the microstepping currently set by M350.",
          "label": "Snnn",
          "optional": true,
          "tag": "S",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M92: Set axis_steps_per_unit",
      "url": "https://reprap.org/wiki/G-code#M92:_Set_axis_steps_per_unit"
    }
  ],
  "M920": [
    {
      "brief": "(Does not apply to STANDALONE stepper drivers.)\nSet or report the firmware Homing Current settings for all Trinamic stepper drivers. All values are in milliamps (mA). Homing Current should be adjusted in conjunction with StallGuard Threshold and Homing Speed to achieve reliable sensorless homing. Refer to Marlin example configurations to find suitable starting values for your hardware.\nSend M920 with no parameters report the Homing Current for all axes.",
      "codes": [
        "M920"
      ],
      "id": "RepRap.M920[0]",
      "parameters": [
        {
          "description": " Current in mA to set for X stepper driver(s)",
          "label": "X[current]",
          "optional": true,
          "tag": "X",
          "values": []
        },
        {
          "description": " Current in mA to set for Y stepper driver(s)",
          "label": "Y[current]",
          "optional": true,
          "tag": "Y",
          "values": []
        },
        {
          "description": " Current in mA to set for Z stepper driver(s)",
          "label": "Z[current]",
          "optional": true,
          "tag": "Z",
          "values": []
        },
        {
          "description": " And the same for any other axes\u2026",
          "label": "...ABCUVW...",
          "optional": true,
          "tag": ".",
          "values": []
        },
        {
          "description": " Zero-based index for multi-stepper axes (I0 for X1, Y1 ; I1 for X2, Y2 ; etc.). Omit to apply to all axis steppers.",
          "label": "I[index]",
          "optional": true,
          "tag": "I",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M920: TMC Homing Current",
      "url": "https://reprap.org/wiki/G-code#M920:_TMC_Homing_Current"
    }
  ],
  "M928": [
    {
      "brief": "",
      "codes": [
        "M928"
      ],
      "id": "RepRap.M928[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M928: Start SD logging",
      "url": "https://reprap.org/wiki/G-code#M928:_Start_SD_logging"
    }
  ],
  "M929": [
    {
      "brief": "",
      "codes": [
        "M929"
      ],
      "id": "RepRap.M929[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M929: Start/stop event logging to SD card",
      "url": "https://reprap.org/wiki/G-code#M929:_Start.2Fstop_event_logging_to_SD_card"
    }
  ],
  "M93": [
    {
      "brief": "",
      "codes": [
        "M93"
      ],
      "id": "RepRap.M93[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M93: Send axis_steps_per_unit",
      "url": "https://reprap.org/wiki/G-code#M93:_Send_axis_steps_per_unit"
    }
  ],
  "M950": [
    {
      "brief": "",
      "codes": [
        "M950"
      ],
      "id": "RepRap.M950[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M950: Create heater, fan or GPIO/servo device",
      "url": "https://reprap.org/wiki/G-code#M950:_Create_heater.2C_fan_or_GPIO.2Fservo_device"
    }
  ],
  "M951": [
    {
      "brief": "",
      "codes": [
        "M951"
      ],
      "id": "RepRap.M951[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M951: Set height following mode parameters",
      "url": "https://reprap.org/wiki/G-code#M951:_Set_height_following_mode_parameters"
    }
  ],
  "M952": [
    {
      "brief": "",
      "codes": [
        "M952"
      ],
      "id": "RepRap.M952[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M952: Set CAN expansion board address and/or normal data rate",
      "url": "https://reprap.org/wiki/G-code#M952:_Set_CAN_expansion_board_address_and.2For_normal_data_rate"
    }
  ],
  "M953": [
    {
      "brief": "Sets the CAN timing on the main board and optionally enables bit rate switching (BRS). On the Duet 3 MB6HC and MB6XD it also enables the second CAN bus CAN0 (RepRapFirmware 3.7.1 and later).",
      "codes": [
        "M953"
      ],
      "id": "RepRap.M953[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M953: Set CAN-FD bus fast data rate",
      "url": "https://reprap.org/wiki/G-code#M953:_Set_CAN-FD_bus_fast_data_rate"
    }
  ],
  "M954": [
    {
      "brief": "",
      "codes": [
        "M954"
      ],
      "id": "RepRap.M954[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M954: Configure as CAN expansion board",
      "url": "https://reprap.org/wiki/G-code#M954:_Configure_as_CAN_expansion_board"
    }
  ],
  "M955": [
    {
      "brief": "",
      "codes": [
        "M955"
      ],
      "id": "RepRap.M955[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M955: Configure Accelerometer",
      "url": "https://reprap.org/wiki/G-code#M955:_Configure_Accelerometer"
    }
  ],
  "M956": [
    {
      "brief": "",
      "codes": [
        "M956"
      ],
      "id": "RepRap.M956[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M956: Collect accelerometer data and write to file",
      "url": "https://reprap.org/wiki/G-code#M956:_Collect_accelerometer_data_and_write_to_file"
    }
  ],
  "M957": [
    {
      "brief": "",
      "codes": [
        "M957"
      ],
      "id": "RepRap.M957[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M957: Raise event",
      "url": "https://reprap.org/wiki/G-code#M957:_Raise_event"
    }
  ],
  "M958": [
    {
      "brief": "",
      "codes": [
        "M958"
      ],
      "id": "RepRap.M958[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M958: Excite harmonic vibration",
      "url": "https://reprap.org/wiki/G-code#M958:_Excite_harmonic_vibration"
    }
  ],
  "M959": [
    {
      "brief": "",
      "codes": [
        "M959"
      ],
      "id": "RepRap.M959[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M959: Configure CAN expansion board behaviour",
      "url": "https://reprap.org/wiki/G-code#M959:_Configure_CAN_expansion_board_behaviour"
    }
  ],
  "M970": [
    {
      "brief": "",
      "codes": [
        "M970"
      ],
      "id": "RepRap.M970[0]",
      "parameters": [
        {
          "description": " 0 = disable, 1 = enable",
          "label": "Xn",
          "optional": true,
          "tag": "X",
          "values": []
        },
        {
          "description": " 0 = disable, 1 = enable",
          "label": "Yn",
          "optional": true,
          "tag": "Y",
          "values": []
        },
        {
          "description": " (RRF) 0 = disable, 1 = enable",
          "label": "{Axis letter}n",
          "optional": true,
          "tag": "{",
          "values": []
        },
        {
          "description": " (RRF) 0 = disable, 1 = enable, one value per extruder",
          "label": "En:n:...",
          "optional": true,
          "tag": "E",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M970: Enable/Disable Phase Stepping",
      "url": "https://reprap.org/wiki/G-code#M970:_Enable.2FDisable_Phase_Stepping"
    }
  ],
  "M970.1": [
    {
      "brief": "",
      "codes": [
        "M970.1"
      ],
      "id": "RepRap.M970.1[0]",
      "parameters": [
        {
          "description": "(RRF 3.6 onwards) velocity constant",
          "label": "{Axis letter}nnn",
          "optional": true,
          "tag": "{",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M970.1: Configure Phase Stepping Velocity Constant",
      "url": "https://reprap.org/wiki/G-code#M970.1:_Configure_Phase_Stepping_Velocity_Constant"
    }
  ],
  "M970.2": [
    {
      "brief": "",
      "codes": [
        "M970.2"
      ],
      "id": "RepRap.M970.2[0]",
      "parameters": [
        {
          "description": "(RRF 3.6 onwards) acceleration constant",
          "label": "{Axis letter}nnn",
          "optional": true,
          "tag": "{",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M970.2: Configure Phase Stepping Acceleration Constant",
      "url": "https://reprap.org/wiki/G-code#M970.2:_Configure_Phase_Stepping_Acceleration_Constant"
    }
  ],
  "M970.3": [
    {
      "brief": "",
      "codes": [
        "M970.3"
      ],
      "id": "RepRap.M970.3[0]",
      "parameters": [
        {
          "description": " Driver number",
          "label": "Pnnn",
          "optional": true,
          "tag": "P",
          "values": []
        },
        {
          "description": " Harmonic of the electrical cycle to correct, 1 to 16",
          "label": "Snn",
          "optional": true,
          "tag": "S",
          "values": []
        },
        {
          "description": " Correction magnitude in degrees, 0 to 90. J0 removes the correction for that harmonic",
          "label": "Jnnn",
          "optional": true,
          "tag": "J",
          "values": []
        },
        {
          "description": " Correction phase in degrees, 0 to 360, default 0",
          "label": "Onnn",
          "optional": true,
          "tag": "O",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M970.3: Configure phase stepping waveform correction",
      "url": "https://reprap.org/wiki/G-code#M970.3:_Configure_phase_stepping_waveform_correction"
    }
  ],
  "M972": [
    {
      "brief": "Outputs the current correction table in format: `<axis>, <direction>, <index>, <mag>, <pha>` per line. Multiple axes can be specified.",
      "codes": [
        "M972"
      ],
      "id": "RepRap.M972[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M972: Retrieve Current Correction",
      "url": "https://reprap.org/wiki/G-code#M972:_Retrieve_Current_Correction"
    }
  ],
  "M973": [
    {
      "brief": "",
      "codes": [
        "M973"
      ],
      "id": "RepRap.M973[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M973: Set Single Entry in Current Correction Table",
      "url": "https://reprap.org/wiki/G-code#M973:_Set_Single_Entry_in_Current_Correction_Table"
    }
  ],
  "M974": [
    {
      "brief": "",
      "codes": [
        "M974"
      ],
      "id": "RepRap.M974[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M974: Measure Print Head Resonance",
      "url": "https://reprap.org/wiki/G-code#M974:_Measure_Print_Head_Resonance"
    }
  ],
  "M975": [
    {
      "brief": "Outputs sampling frequency of the accelerometer as \"sample freq: <freq>\".",
      "codes": [
        "M975"
      ],
      "id": "RepRap.M975[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M975: Measure Dwarf Accelerometer Sampling Frequency",
      "url": "https://reprap.org/wiki/G-code#M975:_Measure_Dwarf_Accelerometer_Sampling_Frequency"
    }
  ],
  "M976": [
    {
      "brief": "",
      "codes": [
        "M976"
      ],
      "id": "RepRap.M976[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M976: Measure Print Head Resonance",
      "url": "https://reprap.org/wiki/G-code#M976:_Measure_Print_Head_Resonance"
    }
  ],
  "M977": [
    {
      "brief": "",
      "codes": [
        "M977"
      ],
      "id": "RepRap.M977[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M977: Calibrate Motor",
      "url": "https://reprap.org/wiki/G-code#M977:_Calibrate_Motor"
    }
  ],
  "M98": [
    {
      "brief": "",
      "codes": [
        "M98"
      ],
      "id": "RepRap.M98[0]",
      "parameters": [
        {
          "description": " Macro filename. In RepRapFirmware 3 this must be enclosed in double-quote characters. In RepRapFirmware 2 the double-quote characters are optional.",
          "label": "Pnnn",
          "optional": true,
          "tag": "P",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M98: Call Macro/Subprogram",
      "url": "https://reprap.org/wiki/G-code#M98:_Call_Macro.2FSubprogram"
    }
  ],
  "M99": [
    {
      "brief": "",
      "codes": [
        "M99"
      ],
      "id": "RepRap.M99[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M99: Return from Macro/Subprogram",
      "url": "https://reprap.org/wiki/G-code#M99:_Return_from_Macro.2FSubprogram"
    }
  ],
  "M995": [
    {
      "brief": "",
      "codes": [
        "M995"
      ],
      "id": "RepRap.M995[0]",
      "parameters": [],
      "related": [],
      "source": "RepRap",
      "title": "M995: Calibrate Touch Screen",
      "url": "https://reprap.org/wiki/G-code#M995:_Calibrate_Touch_Screen"
    }
  ],
  "M997": [
    {
      "brief": "",
      "codes": [
        "M997"
      ],
      "id": "RepRap.M997[0]",
      "parameters": [
        {
          "description": " Firmware module number(s), default 0",
          "label": "Snnn",
          "optional": true,
          "tag": "S",
          "values": []
        },
        {
          "description": " Expansion board address, default 0 (i.e. main controller board)",
          "label": "Bnnn",
          "optional": true,
          "tag": "B",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M997: Perform in-application firmware update",
      "url": "https://reprap.org/wiki/G-code#M997:_Perform_in-application_firmware_update"
    }
  ],
  "M998": [
    {
      "brief": "",
      "codes": [
        "M998"
      ],
      "id": "RepRap.M998[0]",
      "parameters": [
        {
          "description": " Line number",
          "label": "Pnnn",
          "optional": true,
          "tag": "P",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M998: Request resend of line",
      "url": "https://reprap.org/wiki/G-code#M998:_Request_resend_of_line"
    }
  ],
  "M999": [
    {
      "brief": "",
      "codes": [
        "M999"
      ],
      "id": "RepRap.M999[0]",
      "parameters": [
        {
          "description": " Reset flags",
          "label": "Pnnn",
          "optional": true,
          "tag": "P",
          "values": []
        },
        {
          "description": " CAN address of the board to reset (RRF only)",
          "label": "Bnnn",
          "optional": true,
          "tag": "B",
          "values": []
        }
      ],
      "related": [],
      "source": "RepRap",
      "title": "M999: Restart after being stopped by error",
      "url": "https://reprap.org/wiki/G-code#M999:_Restart_after_being_stopped_by_error"
    }
  ],
  "MANUAL_PROBE": [
    {
      "brief": "Run a helper script useful for measuring the height of the nozzle at a given location. If SPEED is specified, it sets the speed of TESTZ commands (the default is 5mm/s). During a manual probe, the following additional commands are available:",
      "codes": [
        "MANUAL_PROBE"
      ],
      "id": "Klipper.MANUAL_PROBE[0]",
      "parameters": [
        {
          "description": "",
          "label": "[SPEED=<speed>]",
          "optional": true,
          "tag": "SPEED",
          "values": []
        }
      ],
      "related": [],
      "source": "Klipper",
      "title": "[manual_probe]",
      "url": "https://www.klipper3d.org/G-Codes.html#manual_probe_1"
    }
  ],
  "MANUAL_STEPPER": [
    {
      "brief": "This command will alter the state of the stepper. Use the ENABLE parameter to enable/disable the stepper. Use the SET_POSITION parameter to force the stepper to think it is at the given position. Use the MOVE parameter to request a movement to the given position. If SPEED and/or ACCEL is specified then the given values will be used instead of the defaults specified in the config file. If an ACCEL of zero is specified then no acceleration will be performed. Normally future G-Code commands will be scheduled to run after the stepper move completes, however if a manual stepper move uses SYNC=0 then future G-Code movement commands may run in parallel with the stepper movement.",
      "codes": [
        "MANUAL_STEPPER"
      ],
      "id": "Klipper.MANUAL_STEPPER[0]",
      "parameters": [
        {
          "description": "",
          "label": "STEPPER=config_name",
          "optional": false,
          "tag": "STEPPER",
          "values": []
        },
        {
          "description": "",
          "label": "[ENABLE=[0|1]]",
          "optional": true,
          "tag": "ENABLE",
          "values": []
        },
        {
          "description": "",
          "label": "[SET_POSITION=<pos>]",
          "optional": true,
          "tag": "SET_POSITION",
          "values": []
        },
        {
          "description": "",
          "label": "[SPEED=<speed>]",
          "optional": true,
          "tag": "SPEED",
          "values": []
        },
        {
          "description": "",
          "label": "[ACCEL=<accel>]",
          "optional": true,
          "tag": "ACCEL",
          "values": []
        },
        {
          "description": "",
          "label": "[MOVE=<pos>]",
          "optional": true,
          "tag": "MOVE",
          "values": []
        },
        {
          "description": "",
          "label": "[SYNC=0]]",
          "optional": true,
          "tag": "SYNC",
          "values": []
        }
      ],
      "related": [],
      "source": "Klipper",
      "title": "[manual_stepper]",
      "url": "https://www.klipper3d.org/G-Codes.html#manual_stepper_1"
    }
  ],
  "MEASURE_AXES_NOISE": [
    {
      "brief": "Measures and outputs the noise for all axes of all enabled accelerometer chips.",
      "codes": [
        "MEASURE_AXES_NOISE"
      ],
      "id": "Klipper.MEASURE_AXES_NOISE[0]",
      "parameters": [],
      "related": [],
      "source": "Klipper",
      "title": "[resonance_tester]",
      "url": "https://www.klipper3d.org/G-Codes.html#measure_axes_noise"
    }
  ],
  "PALETTE_CLEAR": [
    {
      "brief": "This command instructs the Palette 2 to clear all of the input and output paths of filament.",
      "codes": [
        "PALETTE_CLEAR"
      ],
      "id": "Klipper.PALETTE_CLEAR[0]",
      "parameters": [],
      "related": [],
      "source": "Klipper",
      "title": "[palette2]",
      "url": "https://www.klipper3d.org/G-Codes.html#palette_clear"
    }
  ],
  "PALETTE_CONNECT": [
    {
      "brief": "This command initializes the connection with the Palette 2.",
      "codes": [
        "PALETTE_CONNECT"
      ],
      "id": "Klipper.PALETTE_CONNECT[0]",
      "parameters": [],
      "related": [],
      "source": "Klipper",
      "title": "[palette2]",
      "url": "https://www.klipper3d.org/G-Codes.html#palette_connect"
    }
  ],
  "PALETTE_CUT": [
    {
      "brief": "This command instructs the Palette 2 to cut the filament currently loaded in the splice core.",
      "codes": [
        "PALETTE_CUT"
      ],
      "id": "Klipper.PALETTE_CUT[0]",
      "parameters": [],
      "related": [],
      "source": "Klipper",
      "title": "[palette2]",
      "url": "https://www.klipper3d.org/G-Codes.html#palette_cut"
    }
  ],
  "PALETTE_DISCONNECT": [
    {
      "brief": "This command disconnects from the Palette 2.",
      "codes": [
        "PALETTE_DISCONNECT"
      ],
      "id": "Klipper.PALETTE_DISCONNECT[0]",
      "parameters": [],
      "related": [],
      "source": "Klipper",
      "title": "[palette2]",
      "url": "https://www.klipper3d.org/G-Codes.html#palette_disconnect"
    }
  ],
  "PALETTE_SMART_LOAD": [
    {
      "brief": "This command start the smart load sequence on the Palette 2. Filament is loaded automatically by extruding it the distance calibrated on the device for the printer, and instructs the Palette 2 once the loading has been completed. This command is the same as pressing Smart Load directly on the Palette 2 screen after the filament load is complete.",
      "codes": [
        "PALETTE_SMART_LOAD"
      ],
      "id": "Klipper.PALETTE_SMART_LOAD[0]",
      "parameters": [],
      "related": [],
      "source": "Klipper",
      "title": "[palette2]",
      "url": "https://www.klipper3d.org/G-Codes.html#palette_smart_load"
    }
  ],
  "PAUSE": [
    {
      "brief": "Pauses the current print. The current position is captured for restoration upon resume.",
      "codes": [
        "PAUSE"
      ],
      "id": "Klipper.PAUSE[0]",
      "parameters": [],
      "related": [],
      "source": "Klipper",
      "title": "[pause_resume]",
      "url": "https://www.klipper3d.org/G-Codes.html#pause"
    }
  ],
  "PID_CALIBRATE": [
    {
      "brief": "Perform a PID calibration test. The specified heater will be enabled until the specified target temperature is reached, and then the heater will be turned off and on for several cycles. If the WRITE_FILE parameter is enabled, then the file /tmp/heattest.txt will be created with a log of all temperature samples taken during the test.",
      "codes": [
        "PID_CALIBRATE"
      ],
      "id": "Klipper.PID_CALIBRATE[0]",
      "parameters": [
        {
          "description": "",
          "label": "HEATER=<config_name>",
          "optional": false,
          "tag": "HEATER",
          "values": []
        },
        {
          "description": "",
          "label": "TARGET=<temperature>",
          "optional": false,
          "tag": "TARGET",
          "values": []
        },
        {
          "description": "",
          "label": "[WRITE_FILE=1]",
          "optional": true,
          "tag": "WRITE_FILE",
          "values": []
        }
      ],
      "related": [],
      "source": "Klipper",
      "title": "[pid_calibrate]",
      "url": "https://www.klipper3d.org/G-Codes.html#pid_calibrate_1"
    }
  ],
  "PROBE": [
    {
      "brief": "Move the nozzle downwards until the probe triggers. If any of the optional parameters are provided they override their equivalent setting in the probe config section.",
      "codes": [
        "PROBE"
      ],
      "id": "Klipper.PROBE[0]",
      "parameters": [
        {
          "description": "",
          "label": "[PROBE_SPEED=<mm/s>]",
          "optional": true,
          "tag": "PROBE_SPEED",
          "values": []
        },
        {
          "description": "",
          "label": "[LIFT_SPEED=<mm/s>]",
          "optional": true,
          "tag": "LIFT_SPEED",
          "values": []
        },
        {
          "description": "",
          "label": "[SAMPLES=<count>]",
          "optional": true,
          "tag": "SAMPLES",
          "values": []
        },
        {
          "description": "",
          "label": "[SAMPLE_RETRACT_DIST=<mm>]",
          "optional": true,
          "tag": "SAMPLE_RETRACT_DIST",
          "values": []
        },
        {
          "description": "",
          "label": "[SAMPLES_TOLERANCE=<mm>]",
          "optional": true,
          "tag": "SAMPLES_TOLERANCE",
          "values": []
        },
        {
          "description": "",
          "label": "[SAMPLES_TOLERANCE_RETRIES=<count>]",
          "optional": true,
          "tag": "SAMPLES_TOLERANCE_RETRIES",
          "values": []
        },
        {
          "description": "",
          "label": "[SAMPLES_RESULT=median|average]",
          "optional": true,
          "tag": "SAMPLES_RESULT",
          "values": []
        }
      ],
      "related": [],
      "source": "Klipper",
      "title": "[probe]",
      "url": "https://www.klipper3d.org/G-Codes.html#probe_1"
    }
  ],
  "PROBE_ACCURACY": [
    {
      "brief": "Calculate the maximum, minimum, average, median, and standard deviation of multiple probe samples. By default, 10 SAMPLES are taken. Otherwise the optional parameters default to their equivalent setting in the probe config section.",
      "codes": [
        "PROBE_ACCURACY"
      ],
      "id": "Klipper.PROBE_ACCURACY[0]",
      "parameters": [
        {
          "description": "",
          "label": "[PROBE_SPEED=<mm/s>]",
          "optional": true,
          "tag": "PROBE_SPEED",
          "values": []
        },
        {
          "description": "",
          "label": "[SAMPLES=<count>]",
          "optional": true,
          "tag": "SAMPLES",
          "values": []
        },
        {
          "description": "",
          "label": "[SAMPLE_RETRACT_DIST=<mm>]",
          "optional": true,
          "tag": "SAMPLE_RETRACT_DIST",
          "values": []
        }
      ],
      "related": [],
      "source": "Klipper",
      "title": "[probe]",
      "url": "https://www.klipper3d.org/G-Codes.html#probe_accuracy"
    }
  ],
  "PROBE_CALIBRATE": [
    {
      "brief": "Run a helper script useful for calibrating the probe's z_offset. See the PROBE command for details on the optional probe parameters. See the MANUAL_PROBE command for details on the SPEED parameter and the additional commands available while the tool is active. Please note, the PROBE_CALIBRATE command uses the speed variable to move in XY direction as well as Z.",
      "codes": [
        "PROBE_CALIBRATE"
      ],
      "id": "Klipper.PROBE_CALIBRATE[0]",
      "parameters": [
        {
          "description": "",
          "label": "[SPEED=<speed>]",
          "optional": true,
          "tag": "SPEED",
          "values": []
        },
        {
          "description": "",
          "label": "[<probe_parameter>=<value>]",
          "optional": true,
          "tag": "probe_parameter",
          "values": []
        }
      ],
      "related": [],
      "source": "Klipper",
      "title": "[probe]",
      "url": "https://www.klipper3d.org/G-Codes.html#probe_calibrate"
    }
  ],
  "PROBE_EDDY_CURRENT_CALIBRATE": [
    {
      "brief": "This starts a tool that calibrates the sensor resonance frequencies to corresponding Z heights. The tool will take a couple of minutes to complete. After completion, use the SAVE_CONFIG command to store the results in the printer.cfg file.",
      "codes": [
        "PROBE_EDDY_CURRENT_CALIBRATE"
      ],
      "id": "Klipper.PROBE_EDDY_CURRENT_CALIBRATE[0]",
      "parameters": [
        {
          "description": "",
          "label": "CHIP=<config_name>",
          "optional": false,
          "tag": "CHIP",
          "values": []
        },
        {
          "description": "",
          "label": "[MANUAL_METHOD=manual]",
          "optional": true,
          "tag": "MANUAL_METHOD",
          "values": []
        }
      ],
      "related": [],
      "source": "Klipper",
      "title": "[probe_eddy_current]",
      "url": "https://www.klipper3d.org/G-Codes.html#probe_eddy_current_calibrate"
    }
  ],
  "PROBE_EDDY_CURRENT_TAP_CALIBRATE": [
    {
      "brief": "This starts a tool that can calibrate the probe's \"tap_threshold\" parameter. See the eddy probe documentation for details.",
      "codes": [
        "PROBE_EDDY_CURRENT_TAP_CALIBRATE"
      ],
      "id": "Klipper.PROBE_EDDY_CURRENT_TAP_CALIBRATE[0]",
      "parameters": [
        {
          "description": "",
          "label": "[TAP=guess|refine|verify]",
          "optional": true,
          "tag": "TAP",
          "values": []
        }
      ],
      "related": [],
      "source": "Klipper",
      "title": "[probe_eddy_current]",
      "url": "https://www.klipper3d.org/G-Codes.html#probe_eddy_current_tap_calibrate"
    }
  ],
  "QUAD_GANTRY_LEVEL": [
    {
      "brief": "This command will probe the points specified in the config and then make independent adjustments to each Z stepper to compensate for tilt. See the PROBE command for details on the optional probe parameters. The optional RETRIES, RETRY_TOLERANCE, and HORIZONTAL_MOVE_Z values override those options specified in the config file.",
      "codes": [
        "QUAD_GANTRY_LEVEL"
      ],
      "id": "Klipper.QUAD_GANTRY_LEVEL[0]",
      "parameters": [
        {
          "description": "",
          "label": "[RETRIES=<value>]",
          "optional": true,
          "tag": "RETRIES",
          "values": []
        },
        {
          "description": "",
          "label": "[RETRY_TOLERANCE=<value>]",
          "optional": true,
          "tag": "RETRY_TOLERANCE",
          "values": []
        },
        {
          "description": "",
          "label": "[HORIZONTAL_MOVE_Z=<value>]",
          "optional": true,
          "tag": "HORIZONTAL_MOVE_Z",
          "values": []
        },
        {
          "description": "",
          "label": "[<probe_parameter>=<value>]",
          "optional": true,
          "tag": "probe_parameter",
          "values": []
        }
      ],
      "related": [],
      "source": "Klipper",
      "title": "[quad_gantry_level]",
      "url": "https://www.klipper3d.org/G-Codes.html#quad_gantry_level_1"
    }
  ],
  "QUERY_ADC": [
    {
      "brief": "Report the last analog value received for a configured analog pin. If NAME is not provided, the list of available adc names are reported. If PULLUP is provided (as a value in Ohms), the raw analog value along with the equivalent resistance given that pullup is reported.",
      "codes": [
        "QUERY_ADC"
      ],
      "id": "Klipper.QUERY_ADC[0]",
      "parameters": [
        {
          "description": "",
          "label": "[NAME=<config_name>]",
          "optional": true,
          "tag": "NAME",
          "values": []
        },
        {
          "description": "",
          "label": "[PULLUP=<value>]",
          "optional": true,
          "tag": "PULLUP",
          "values": []
        }
      ],
      "related": [],
      "source": "Klipper",
      "title": "[query_adc]",
      "url": "https://www.klipper3d.org/G-Codes.html#query_adc_1"
    }
  ],
  "QUERY_ENDSTOPS": [
    {
      "brief": "Probe the axis endstops and report if they are \"triggered\" or in an \"open\" state. This command is typically used to verify that an endstop is working correctly.",
      "codes": [
        "QUERY_ENDSTOPS"
      ],
      "id": "Klipper.QUERY_ENDSTOPS[0]",
      "parameters": [],
      "related": [],
      "source": "Klipper",
      "title": "[query_endstops]",
      "url": "https://www.klipper3d.org/G-Codes.html#query_endstops_1"
    }
  ],
  "QUERY_FILAMENT_SENSOR": [
    {
      "brief": "Queries the current status of the filament sensor. The data displayed on the terminal will depend on the sensor type defined in the configuration.",
      "codes": [
        "QUERY_FILAMENT_SENSOR"
      ],
      "id": "Klipper.QUERY_FILAMENT_SENSOR[0]",
      "parameters": [
        {
          "description": "",
          "label": "SENSOR=<sensor_name>",
          "optional": false,
          "tag": "SENSOR",
          "values": []
        }
      ],
      "related": [],
      "source": "Klipper",
      "title": "[filament_switch_sensor]",
      "url": "https://www.klipper3d.org/G-Codes.html#query_filament_sensor"
    }
  ],
  "QUERY_FILAMENT_WIDTH": [
    {
      "brief": "Return the current measured filament width, the state of the width sensor, the state of the filament sensor and the state of flow compensation.",
      "codes": [
        "QUERY_FILAMENT_WIDTH"
      ],
      "id": "Klipper.QUERY_FILAMENT_WIDTH[0]",
      "parameters": [],
      "related": [],
      "source": "Klipper",
      "title": "[hall_filament_width_sensor]",
      "url": "https://www.klipper3d.org/G-Codes.html#query_filament_width"
    }
  ],
  "QUERY_PROBE": [
    {
      "brief": "Report the current status of the probe (\"triggered\" or \"open\").",
      "codes": [
        "QUERY_PROBE"
      ],
      "id": "Klipper.QUERY_PROBE[0]",
      "parameters": [],
      "related": [],
      "source": "Klipper",
      "title": "[probe]",
      "url": "https://www.klipper3d.org/G-Codes.html#query_probe"
    }
  ],
  "QUERY_RAW_FILAMENT_WIDTH": [
    {
      "brief": "Return the current ADC channel readings and RAW sensor value for calibration points.",
      "codes": [
        "QUERY_RAW_FILAMENT_WIDTH"
      ],
      "id": "Klipper.QUERY_RAW_FILAMENT_WIDTH[0]",
      "parameters": [],
      "related": [],
      "source": "Klipper",
      "title": "[hall_filament_width_sensor]",
      "url": "https://www.klipper3d.org/G-Codes.html#query_raw_filament_width"
    }
  ],
  "RESET_FILAMENT_WIDTH_SENSOR": [
    {
      "brief": "Clear all sensor readings. Helpful after filament change. Resets flow rate to 100%.",
      "codes": [
        "RESET_FILAMENT_WIDTH_SENSOR"
      ],
      "id": "Klipper.RESET_FILAMENT_WIDTH_SENSOR[0]",
      "parameters": [],
      "related": [],
      "source": "Klipper",
      "title": "[hall_filament_width_sensor]",
      "url": "https://www.klipper3d.org/G-Codes.html#reset_filament_width_sensor"
    }
  ],
  "RESET_SMART_EFFECTOR": [
    {
      "brief": "Resets Smart Effector sensitivity to its factory settings. Requires control_pin to be provided in the config section.",
      "codes": [
        "RESET_SMART_EFFECTOR"
      ],
      "id": "Klipper.RESET_SMART_EFFECTOR[0]",
      "parameters": [],
      "related": [],
      "source": "Klipper",
      "title": "[smart_effector]",
      "url": "https://www.klipper3d.org/G-Codes.html#reset_smart_effector"
    }
  ],
  "RESTART": [
    {
      "brief": "This will cause the host software to reload its config and perform an internal reset. This command will not clear error state from the micro-controller (see FIRMWARE_RESTART) nor will it load new software (see the FAQ).",
      "codes": [
        "RESTART"
      ],
      "id": "Klipper.RESTART[0]",
      "parameters": [],
      "related": [],
      "source": "Klipper",
      "title": "[gcode]",
      "url": "https://www.klipper3d.org/G-Codes.html#restart"
    }
  ],
  "RESTORE_DUAL_CARRIAGE_STATE": [
    {
      "brief": "Restore the previously saved states of all dual and their primary carriages. This command restores the modes of the carriages and moves them to their previously saved positions, unless \"MOVE=0\" is specified. If positions are being restored and \"MOVE_SPEED\" is specified, then the carriages will move with at most the provided speed (in mm/s); otherwise the homing speeds of the corresponding carriages will be used as a reference. Note that the carriages restore their positions only over their own axes, which may be necessary to correctly restore COPY and MIRROR mode of the dual carriage. In addition, this command updates the Klipper toolhead position for each axis that has some dual carriages: it is set to match the actual position of the activated primary carriage of an axis or, if an axis does not have a saved primary carriage, to the axis position when SAVE_DUAL_CARRIAGE_STATE command was called.",
      "codes": [
        "RESTORE_DUAL_CARRIAGE_STATE"
      ],
      "id": "Klipper.RESTORE_DUAL_CARRIAGE_STATE[0]",
      "parameters": [
        {
          "description": "",
          "label": "[NAME=<state_name>]",
          "optional": true,
          "tag": "NAME",
          "values": []
        },
        {
          "description": "",
          "label": "[MOVE=[0|1]",
          "optional": true,
          "tag": "MOVE",
          "values": []
        },
        {
          "description": "",
          "label": "[MOVE_SPEED=<speed>]]",
          "optional": true,
          "tag": "MOVE_SPEED",
          "values": []
        }
      ],
      "related": [],
      "source": "Klipper",
      "title": "[dual_carriage]",
      "url": "https://www.klipper3d.org/G-Codes.html#restore_dual_carriage_state"
    }
  ],
  "RESTORE_GCODE_STATE": [
    {
      "brief": "Restore a state previously saved via SAVE_GCODE_STATE. If \"MOVE=1\" is specified then a toolhead move will be issued to move back to the previous XYZ position. If \"MOVE_SPEED\" is specified then the toolhead move will be performed with the given speed (in mm/s); otherwise the toolhead move will use the restored g-code speed.",
      "codes": [
        "RESTORE_GCODE_STATE"
      ],
      "id": "Klipper.RESTORE_GCODE_STATE[0]",
      "parameters": [
        {
          "description": "",
          "label": "[NAME=<state_name>]",
          "optional": true,
          "tag": "NAME",
          "values": []
        },
        {
          "description": "",
          "label": "[MOVE=1",
          "optional": true,
          "tag": "MOVE",
          "values": []
        },
        {
          "description": "",
          "label": "[MOVE_SPEED=<speed>]]",
          "optional": true,
          "tag": "MOVE_SPEED",
          "values": []
        }
      ],
      "related": [],
      "source": "Klipper",
      "title": "[gcode_move]",
      "url": "https://www.klipper3d.org/G-Codes.html#restore_gcode_state"
    }
  ],
  "RESUME": [
    {
      "brief": "Resumes the print from a pause, first restoring the previously captured position. The VELOCITY parameter determines the speed at which the tool should return to the original captured position.",
      "codes": [
        "RESUME"
      ],
      "id": "Klipper.RESUME[0]",
      "parameters": [
        {
          "description": "",
          "label": "[VELOCITY=<value>]",
          "optional": true,
          "tag": "VELOCITY",
          "values": []
        }
      ],
      "related": [],
      "source": "Klipper",
      "title": "[pause_resume]",
      "url": "https://www.klipper3d.org/G-Codes.html#resume"
    }
  ],
  "SAVE_CONFIG": [
    {
      "brief": "This command will overwrite the main printer config file and restart the host software. This command is used in conjunction with other calibration commands to store the results of calibration tests.",
      "codes": [
        "SAVE_CONFIG"
      ],
      "id": "Klipper.SAVE_CONFIG[0]",
      "parameters": [],
      "related": [],
      "source": "Klipper",
      "title": "[configfile]",
      "url": "https://www.klipper3d.org/G-Codes.html#save_config"
    }
  ],
  "SAVE_DUAL_CARRIAGE_STATE": [
    {
      "brief": "Save the current positions of the dual carriages and their modes. Saving and restoring DUAL_CARRIAGE state can be useful in scripts and macros, as well as in homing routine overrides. If NAME is provided it allows one to name the saved state to the given string. If NAME is not provided it defaults to \"default\".",
      "codes": [
        "SAVE_DUAL_CARRIAGE_STATE"
      ],
      "id": "Klipper.SAVE_DUAL_CARRIAGE_STATE[0]",
      "parameters": [
        {
          "description": "",
          "label": "[NAME=<state_name>]",
          "optional": true,
          "tag": "NAME",
          "values": []
        }
      ],
      "related": [],
      "source": "Klipper",
      "title": "[dual_carriage]",
      "url": "https://www.klipper3d.org/G-Codes.html#save_dual_carriage_state"
    }
  ],
  "SAVE_GCODE_STATE": [
    {
      "brief": "Save the current g-code coordinate parsing state. Saving and restoring the g-code state is useful in scripts and macros. This command saves the current g-code absolute coordinate mode (G90/G91), force relative extrude mode (M83/M82), origin (G92), offset (SET_GCODE_OFFSET), speed override (M220), extruder override (M221), move speed, current XYZ position, and relative extruder \"E\" position. If NAME is provided it allows one to name the saved state to the given string. If NAME is not provided it defaults to \"default\".",
      "codes": [
        "SAVE_GCODE_STATE"
      ],
      "id": "Klipper.SAVE_GCODE_STATE[0]",
      "parameters": [
        {
          "description": "",
          "label": "[NAME=<state_name>]",
          "optional": true,
          "tag": "NAME",
          "values": []
        }
      ],
      "related": [],
      "source": "Klipper",
      "title": "[gcode_move]",
      "url": "https://www.klipper3d.org/G-Codes.html#save_gcode_state"
    }
  ],
  "SAVE_VARIABLE": [
    {
      "brief": "Saves the variable to disk so that it can be used across restarts. The VARIABLE must be lowercase. All stored variables are loaded into the printer.save_variables.variables dict at startup and can be used in gcode macros. The provided VALUE is parsed as a Python literal.",
      "codes": [
        "SAVE_VARIABLE"
      ],
      "id": "Klipper.SAVE_VARIABLE[0]",
      "parameters": [
        {
          "description": "",
          "label": "VARIABLE=<name>",
          "optional": false,
          "tag": "VARIABLE",
          "values": []
        },
        {
          "description": "",
          "label": "VALUE=<value>",
          "optional": false,
          "tag": "VALUE",
          "values": []
        }
      ],
      "related": [],
      "source": "Klipper",
      "title": "[save_variables]",
      "url": "https://www.klipper3d.org/G-Codes.html#save_variable"
    }
  ],
  "SCREWS_TILT_CALCULATE": [
    {
      "brief": "This command will invoke the bed screws adjustment tool. It will command the nozzle to different locations (as defined in the config file) probing the z height and calculate the number of knob turns to adjust the bed level. If DIRECTION is specified, the knob turns will all be in the same direction, clockwise (CW) or counterclockwise (CCW). See the PROBE command for details on the optional probe parameters. IMPORTANT: You MUST always do a G28 before using this command. If MAX_DEVIATION is specified, the command will raise a gcode error if any difference in the screw height relative to the base screw height is greater than the value provided. The optional HORIZONTAL_MOVE_Z value overrides the horizontal_move_z option specified in the config file.",
      "codes": [
        "SCREWS_TILT_CALCULATE"
      ],
      "id": "Klipper.SCREWS_TILT_CALCULATE[0]",
      "parameters": [
        {
          "description": "",
          "label": "[DIRECTION=CW|CCW]",
          "optional": true,
          "tag": "DIRECTION",
          "values": []
        },
        {
          "description": "",
          "label": "[MAX_DEVIATION=<value>]",
          "optional": true,
          "tag": "MAX_DEVIATION",
          "values": []
        },
        {
          "description": "",
          "label": "[HORIZONTAL_MOVE_Z=<value>]",
          "optional": true,
          "tag": "HORIZONTAL_MOVE_Z",
          "values": []
        },
        {
          "description": "",
          "label": "[<probe_parameter>=<value>]",
          "optional": true,
          "tag": "probe_parameter",
          "values": []
        }
      ],
      "related": [],
      "source": "Klipper",
      "title": "[screws_tilt_adjust]",
      "url": "https://www.klipper3d.org/G-Codes.html#screws_tilt_calculate"
    }
  ],
  "SDCARD_LOOP_BEGIN": [
    {
      "brief": "Begin a looped section in the SD print. A count of 0 indicates that the section should be looped indefinitely.",
      "codes": [
        "SDCARD_LOOP_BEGIN"
      ],
      "id": "Klipper.SDCARD_LOOP_BEGIN[0]",
      "parameters": [
        {
          "description": "",
          "label": "COUNT=<count>",
          "optional": false,
          "tag": "COUNT",
          "values": []
        }
      ],
      "related": [],
      "source": "Klipper",
      "title": "[sdcard_loop]",
      "url": "https://www.klipper3d.org/G-Codes.html#sdcard_loop_begin"
    }
  ],
  "SDCARD_LOOP_DESIST": [
    {
      "brief": "Complete existing loops without further iterations.",
      "codes": [
        "SDCARD_LOOP_DESIST"
      ],
      "id": "Klipper.SDCARD_LOOP_DESIST[0]",
      "parameters": [],
      "related": [],
      "source": "Klipper",
      "title": "[sdcard_loop]",
      "url": "https://www.klipper3d.org/G-Codes.html#sdcard_loop_desist"
    }
  ],
  "SDCARD_LOOP_END": [
    {
      "brief": "End a looped section in the SD print.",
      "codes": [
        "SDCARD_LOOP_END"
      ],
      "id": "Klipper.SDCARD_LOOP_END[0]",
      "parameters": [],
      "related": [],
      "source": "Klipper",
      "title": "[sdcard_loop]",
      "url": "https://www.klipper3d.org/G-Codes.html#sdcard_loop_end"
    }
  ],
  "SDCARD_PRINT_FILE": [
    {
      "brief": "Load a file and start SD print.",
      "codes": [
        "SDCARD_PRINT_FILE"
      ],
      "id": "Klipper.SDCARD_PRINT_FILE[0]",
      "parameters": [
        {
          "description": "",
          "label": "FILENAME=<filename>",
          "optional": false,
          "tag": "FILENAME",
          "values": []
        }
      ],
      "related": [],
      "source": "Klipper",
      "title": "[virtual_sdcard]",
      "url": "https://www.klipper3d.org/G-Codes.html#sdcard_print_file"
    }
  ],
  "SDCARD_RESET_FILE": [
    {
      "brief": "Unload file and clear SD state.",
      "codes": [
        "SDCARD_RESET_FILE"
      ],
      "id": "Klipper.SDCARD_RESET_FILE[0]",
      "parameters": [],
      "related": [],
      "source": "Klipper",
      "title": "[virtual_sdcard]",
      "url": "https://www.klipper3d.org/G-Codes.html#sdcard_reset_file"
    }
  ],
  "SET_DIGIPOT": [
    {
      "brief": "This command will change the current value of the digipot. This value should typically be between 0.0 and 1.0, unless a 'scale' is defined in the config. When 'scale' is defined, then this value should be between 0.0 and 'scale'.",
      "codes": [
        "SET_DIGIPOT"
      ],
      "id": "Klipper.SET_DIGIPOT[0]",
      "parameters": [
        {
          "description": "",
          "label": "DIGIPOT=config_name",
          "optional": false,
          "tag": "DIGIPOT",
          "values": []
        },
        {
          "description": "",
          "label": "WIPER=<value>",
          "optional": false,
          "tag": "WIPER",
          "values": []
        }
      ],
      "related": [],
      "source": "Klipper",
      "title": "[mcp4018]",
      "url": "https://www.klipper3d.org/G-Codes.html#set_digipot"
    }
  ],
  "SET_DISPLAY_GROUP": [
    {
      "brief": "Set the active display group of an lcd display. This allows to define multiple display data groups in the config, e.g. [display_data <group> <elementname>] and switch between them using this extended gcode command. If DISPLAY is not specified it defaults to \"display\" (the primary display).",
      "codes": [
        "SET_DISPLAY_GROUP"
      ],
      "id": "Klipper.SET_DISPLAY_GROUP[0]",
      "parameters": [
        {
          "description": "",
          "label": "[DISPLAY=<display>]",
          "optional": true,
          "tag": "DISPLAY",
          "values": []
        },
        {
          "description": "",
          "label": "GROUP=<group>",
          "optional": false,
          "tag": "GROUP",
          "values": []
        }
      ],
      "related": [],
      "source": "Klipper",
      "title": "[display]",
      "url": "https://www.klipper3d.org/G-Codes.html#set_display_group"
    }
  ],
  "SET_DUAL_CARRIAGE": [
    {
      "brief": "This command will change the mode of the specified carriage. If no MODE is provided it defaults to PRIMARY. <carriage> must reference a defined primary or dual carriage for generic_cartesian kinematics or be 0 (for primary carriage) or 1 (for dual carriage) for all other kinematics supporting IDEX. Setting the mode to PRIMARY deactivates all other carriages on the same axis and makes the specified carriage execute subsequent G-Code movement commands as-is. Before activating COPY or MIRROR mode for a carriage, a different one must be activated as PRIMARY on the same axis. When set to either of these two modes, the carriage will track the subsequent G-Code moves and either copy relative movements (in COPY mode) or execute them in the opposite (mirror) direction (in MIRROR mode). Setting the mode to INACTIVE deactivates the carriage and makes it ignore further G-Code moves. Note that deactivating the primary carriage on the axis does not disable other carriages working in COPY or MIRROR mode, which can be used to disable printing a failed part by any of the tools and park that tool to prevent collisions with an unfinished part, see this sample configuration for macros examples.",
      "codes": [
        "SET_DUAL_CARRIAGE"
      ],
      "id": "Klipper.SET_DUAL_CARRIAGE[0]",
      "parameters": [
        {
          "description": "",
          "label": "CARRIAGE=<carriage>",
          "optional": false,
          "tag": "CARRIAGE",
          "values": []
        },
        {
          "description": "",
          "label": "[MODE=[PRIMARY|COPY|MIRROR|INACTIVE]]",
          "optional": true,
          "tag": "MODE",
          "values": []
        }
      ],
      "related": [],
      "source": "Klipper",
      "title": "[dual_carriage]",
      "url": "https://www.klipper3d.org/G-Codes.html#set_dual_carriage"
    }
  ],
  "SET_EXTRUDER_ROTATION_DISTANCE": [
    {
      "brief": "Set a new value for the provided extruder stepper's \"rotation distance\" (as defined in an extruder or extruder_stepper config section). If the rotation distance is a negative number then the stepper motion will be inverted (relative to the stepper direction specified in the config file). Changed settings are not retained on Klipper reset. Use with caution as small changes can result in excessive pressure between extruder and hotend. Do proper calibration with filament before use. If 'DISTANCE' value is not provided then this command will return the current rotation distance.",
      "codes": [
        "SET_EXTRUDER_ROTATION_DISTANCE"
      ],
      "id": "Klipper.SET_EXTRUDER_ROTATION_DISTANCE[0]",
      "parameters": [
        {
          "description": "",
          "label": "EXTRUDER=<config_name>",
          "optional": false,
          "tag": "EXTRUDER",
          "values": []
        },
        {
          "description": "",
          "label": "[DISTANCE=<distance>]",
          "optional": true,
          "tag": "DISTANCE",
          "values": []
        }
      ],
      "related": [],
      "source": "Klipper",
      "title": "[extruder]",
      "url": "https://www.klipper3d.org/G-Codes.html#set_extruder_rotation_distance"
    }
  ],
  "SET_FAN_SPEED": [
    {
      "brief": "This command sets the speed of a fan. \"speed\" must be between 0.0 and 1.0.",
      "codes": [
        "SET_FAN_SPEED"
      ],
      "id": "Klipper.SET_FAN_SPEED[0]",
      "parameters": [
        {
          "description": "",
          "label": "FAN=config_name",
          "optional": false,
          "tag": "FAN",
          "values": []
        },
        {
          "description": "",
          "label": "SPEED=<speed>",
          "optional": false,
          "tag": "SPEED",
          "values": []
        }
      ],
      "related": [],
      "source": "Klipper",
      "title": "[fan_generic]",
      "url": "https://www.klipper3d.org/G-Codes.html#set_fan_speed"
    }
  ],
  "SET_FILAMENT_SENSOR": [
    {
      "brief": "Sets the filament sensor on/off. If ENABLE is set to 0, the filament sensor will be disabled, if set to 1 it is enabled.",
      "codes": [
        "SET_FILAMENT_SENSOR"
      ],
      "id": "Klipper.SET_FILAMENT_SENSOR[0]",
      "parameters": [
        {
          "description": "",
          "label": "SENSOR=<sensor_name>",
          "optional": false,
          "tag": "SENSOR",
          "values": []
        },
        {
          "description": "",
          "label": "ENABLE=[0|1]",
          "optional": false,
          "tag": "ENABLE",
          "values": []
        }
      ],
      "related": [],
      "source": "Klipper",
      "title": "[filament_switch_sensor]",
      "url": "https://www.klipper3d.org/G-Codes.html#set_filament_sensor"
    }
  ],
  "SET_GCODE_OFFSET": [
    {
      "brief": "Set a positional offset to apply to future G-Code commands. This is commonly used to virtually change the Z bed offset or to set nozzle XY offsets when switching extruders. For example, if \"SET_GCODE_OFFSET Z=0.2\" is sent, then future G-Code moves will have 0.2mm added to their Z height. If the X_ADJUST style parameters are used, then the adjustment will be added to any existing offset (eg, \"SET_GCODE_OFFSET Z=-0.2\" followed by \"SET_GCODE_OFFSET Z_ADJUST=0.3\" would result in a total Z offset of 0.1). If \"MOVE=1\" is specified then a toolhead move will be issued to apply the given offset (otherwise the offset will take effect on the next absolute G-Code move that specifies the given axis). If \"MOVE_SPEED\" is specified then the toolhead move will be performed with the given speed (in mm/s); otherwise the toolhead move will use the last specified G-Code speed.",
      "codes": [
        "SET_GCODE_OFFSET"
      ],
      "id": "Klipper.SET_GCODE_OFFSET[0]",
      "parameters": [
        {
          "description": "",
          "label": "[X=<pos>|X_ADJUST=<adjust>]",
          "optional": true,
          "tag": "X",
          "values": []
        },
        {
          "description": "",
          "label": "[Y=<pos>|Y_ADJUST=<adjust>]",
          "optional": true,
          "tag": "Y",
          "values": []
        },
        {
          "description": "",
          "label": "[Z=<pos>|Z_ADJUST=<adjust>]",
          "optional": true,
          "tag": "Z",
          "values": []
        },
        {
          "description": "",
          "label": "[MOVE=1",
          "optional": true,
          "tag": "MOVE",
          "values": []
        },
        {
          "description": "",
          "label": "[MOVE_SPEED=<speed>]]",
          "optional": true,
          "tag": "MOVE_SPEED",
          "values": []
        }
      ],
      "related": [],
      "source": "Klipper",
      "title": "[gcode_move]",
      "url": "https://www.klipper3d.org/G-Codes.html#set_gcode_offset"
    }
  ],
  "SET_GCODE_VARIABLE": [
    {
      "brief": "This command allows one to change the value of a gcode_macro variable at run-time. The provided VALUE is parsed as a Python literal.",
      "codes": [
        "SET_GCODE_VARIABLE"
      ],
      "id": "Klipper.SET_GCODE_VARIABLE[0]",
      "parameters": [
        {
          "description": "",
          "label": "MACRO=<macro_name>",
          "optional": false,
          "tag": "MACRO",
          "values": []
        },
        {
          "description": "",
          "label": "VARIABLE=<name>",
          "optional": false,
          "tag": "VARIABLE",
          "values": []
        },
        {
          "description": "",
          "label": "VALUE=<value>",
          "optional": false,
          "tag": "VALUE",
          "values": []
        }
      ],
      "related": [],
      "source": "Klipper",
      "title": "[gcode_macro]",
      "url": "https://www.klipper3d.org/G-Codes.html#set_gcode_variable"
    }
  ],
  "SET_HEATER_TEMPERATURE": [
    {
      "brief": "Sets the target temperature for a heater. If a target temperature is not supplied, the target is 0.",
      "codes": [
        "SET_HEATER_TEMPERATURE"
      ],
      "id": "Klipper.SET_HEATER_TEMPERATURE[0]",
      "parameters": [
        {
          "description": "",
          "label": "HEATER=<heater_name>",
          "optional": false,
          "tag": "HEATER",
          "values": []
        },
        {
          "description": "",
          "label": "[TARGET=<target_temperature>]",
          "optional": true,
          "tag": "TARGET",
          "values": []
        }
      ],
      "related": [],
      "source": "Klipper",
      "title": "[heaters]",
      "url": "https://www.klipper3d.org/G-Codes.html#set_heater_temperature"
    }
  ],
  "SET_IDLE_TIMEOUT": [
    {
      "brief": "Allows the user to set the idle timeout (in seconds).",
      "codes": [
        "SET_IDLE_TIMEOUT"
      ],
      "id": "Klipper.SET_IDLE_TIMEOUT[0]",
      "parameters": [
        {
          "description": "",
          "label": "[TIMEOUT=<timeout>]",
          "optional": true,
          "tag": "TIMEOUT",
          "values": []
        }
      ],
      "related": [],
      "source": "Klipper",
      "title": "[idle_timeout]",
      "url": "https://www.klipper3d.org/G-Codes.html#set_idle_timeout"
    }
  ],
  "SET_INPUT_SHAPER": [
    {
      "brief": "Modify input shaper parameters. Note that SHAPER_TYPE parameter resets input shaper for all axes even if different shaper types have been configured in [input_shaper] section. SHAPER_TYPE cannot be used together with any of SHAPER_TYPE_X, SHAPER_TYPE_Y, and SHAPER_TYPE_Z parameters. See config reference for more details on each of these parameters.",
      "codes": [
        "SET_INPUT_SHAPER"
      ],
      "id": "Klipper.SET_INPUT_SHAPER[0]",
      "parameters": [
        {
          "description": "",
          "label": "[SHAPER_FREQ_X=<shaper_freq_x>]",
          "optional": true,
          "tag": "SHAPER_FREQ_X",
          "values": []
        },
        {
          "description": "",
          "label": "[SHAPER_FREQ_Y=<shaper_freq_y>]",
          "optional": true,
          "tag": "SHAPER_FREQ_Y",
          "values": []
        },
        {
          "description": "",
          "label": "[SHAPER_FREQ_Y=<shaper_freq_z>]",
          "optional": true,
          "tag": "SHAPER_FREQ_Y",
          "values": []
        },
        {
          "description": "",
          "label": "[DAMPING_RATIO_X=<damping_ratio_x>]",
          "optional": true,
          "tag": "DAMPING_RATIO_X",
          "values": []
        },
        {
          "description": "",
          "label": "[DAMPING_RATIO_Y=<damping_ratio_y>]",
          "optional": true,
          "tag": "DAMPING_RATIO_Y",
          "values": []
        },
        {
          "description": "",
          "label": "[DAMPING_RATIO_Z=<damping_ratio_z>]",
          "optional": true,
          "tag": "DAMPING_RATIO_Z",
          "values": []
        },
        {
          "description": "",
          "label": "[SHAPER_TYPE=<shaper>]",
          "optional": true,
          "tag": "SHAPER_TYPE",
          "values": []
        },
        {
          "description": "",
          "label": "[SHAPER_TYPE_X=<shaper_type_x>]",
          "optional": true,
          "tag": "SHAPER_TYPE_X",
          "values": []
        },
        {
          "description": "",
          "label": "[SHAPER_TYPE_Y=<shaper_type_y>]",
          "optional": true,
          "tag": "SHAPER_TYPE_Y",
          "values": []
        },
        {
          "description": "",
          "label": "[SHAPER_TYPE_Z=<shaper_type_z>]",
          "optional": true,
          "tag": "SHAPER_TYPE_Z",
          "values": []
        }
      ],
      "related": [],
      "source": "Klipper",
      "title": "[input_shaper]",
      "url": "https://www.klipper3d.org/G-Codes.html#set_input_shaper"
    }
  ],
  "SET_KINEMATIC_POSITION": [
    {
      "brief": "Force the low-level kinematic code to believe the toolhead is at the given cartesian position and set/clear homed status. This is a diagnostic and debugging command; use SET_GCODE_OFFSET and/or G92 for regular axis transformations. Setting an incorrect or invalid position may lead to internal software errors.",
      "codes": [
        "SET_KINEMATIC_POSITION"
      ],
      "id": "Klipper.SET_KINEMATIC_POSITION[0]",
      "parameters": [
        {
          "description": "",
          "label": "[X=<value>]",
          "optional": true,
          "tag": "X",
          "values": []
        },
        {
          "description": "",
          "label": "[Y=<value>]",
          "optional": true,
          "tag": "Y",
          "values": []
        },
        {
          "description": "",
          "label": "[Z=<value>]",
          "optional": true,
          "tag": "Z",
          "values": []
        },
        {
          "description": "",
          "label": "[SET_HOMED=<[X][Y][Z]>]",
          "optional": true,
          "tag": "SET_HOMED",
          "values": []
        },
        {
          "description": "",
          "label": "[CLEAR_HOMED=<[X][Y][Z]>]",
          "optional": true,
          "tag": "CLEAR_HOMED",
          "values": []
        }
      ],
      "related": [],
      "source": "Klipper",
      "title": "[force_move]",
      "url": "https://www.klipper3d.org/G-Codes.html#set_kinematic_position"
    }
  ],
  "SET_LED": [
    {
      "brief": "This sets the LED output. Each color <value> must be between 0.0 and 1.0. The WHITE option is only valid on RGBW LEDs. If the LED supports multiple chips in a daisy-chain then one may specify INDEX to alter the color of just the given chip (1 for the first chip, 2 for the second, etc.). If INDEX is not provided then all LEDs in the daisy-chain will be set to the provided color. If TRANSMIT=0 is specified then the color change will only be made on the next SET_LED command that does not specify TRANSMIT=0; this may be useful in combination with the INDEX parameter to batch multiple updates in a daisy-chain. By default, the SET_LED command will sync it's changes with other ongoing gcode commands. This can lead to undesirable behavior if LEDs are being set while the printer is not printing as it will reset the idle timeout. If careful timing is not needed, the optional SYNC=0 parameter can be specified to apply the changes without resetting the idle timeout.",
      "codes": [
        "SET_LED"
      ],
      "id": "Klipper.SET_LED[0]",
      "parameters": [
        {
          "description": "",
          "label": "LED=<config_name>",
          "optional": false,
          "tag": "LED",
          "values": []
        },
        {
          "description": "",
          "label": "RED=<value>",
          "optional": false,
          "tag": "RED",
          "values": []
        },
        {
          "description": "",
          "label": "GREEN=<value>",
          "optional": false,
          "tag": "GREEN",
          "values": []
        },
        {
          "description": "",
          "label": "BLUE=<value>",
          "optional": false,
          "tag": "BLUE",
          "values": []
        },
        {
          "description": "",
          "label": "WHITE=<value>",
          "optional": false,
          "tag": "WHITE",
          "values": []
        },
        {
          "description": "",
          "label": "[INDEX=<index>]",
          "optional": true,
          "tag": "INDEX",
          "values": []
        },
        {
          "description": "",
          "label": "[TRANSMIT=0]",
          "optional": true,
          "tag": "TRANSMIT",
          "values": []
        },
        {
          "description": "",
          "label": "[SYNC=1]",
          "optional": true,
          "tag": "SYNC",
          "values": []
        }
      ],
      "related": [],
      "source": "Klipper",
      "title": "[led]",
      "url": "https://www.klipper3d.org/G-Codes.html#set_led"
    }
  ],
  "SET_LED_TEMPLATE": [
    {
      "brief": "Assign a display_template to a given LED. For example, if one defined a [display_template my_led_template] config section then one could assign TEMPLATE=my_led_template here. The display_template should produce a comma separated string containing four floating point numbers corresponding to red, green, blue, and white color settings. The template will be continuously evaluated and the LED will be automatically set to the resulting colors. One may set display_template parameters to use during template evaluation (parameters will be parsed as Python literals). If INDEX is not specified then all chips in the LED's daisy-chain will be set to the template, otherwise only the chip with the given index will be updated. If TEMPLATE is an empty string then this command will clear any previous template assigned to the LED (one can then use SET_LED commands to manage the LED's color settings).",
      "codes": [
        "SET_LED_TEMPLATE"
      ],
      "id": "Klipper.SET_LED_TEMPLATE[0]",
      "parameters": [
        {
          "description": "",
          "label": "LED=<led_name>",
          "optional": false,
          "tag": "LED",
          "values": []
        },
        {
          "description": "",
          "label": "TEMPLATE=<template_name>",
          "optional": false,
          "tag": "TEMPLATE",
          "values": []
        },
        {
          "description": "",
          "label": "[<param_x>=<literal>]",
          "optional": true,
          "tag": "param_x",
          "values": []
        },
        {
          "description": "",
          "label": "[INDEX=<index>]",
          "optional": true,
          "tag": "INDEX",
          "values": []
        }
      ],
      "related": [],
      "source": "Klipper",
      "title": "[led]",
      "url": "https://www.klipper3d.org/G-Codes.html#set_led_template"
    }
  ],
  "SET_PIN": [
    {
      "brief": "Set the pin to the given output VALUE. VALUE should be 0 or 1 for \"digital\" output pins. For PWM pins, set to a value between 0.0 and 1.0, or between 0.0 and scale if a scale is configured in the output_pin config section.",
      "codes": [
        "SET_PIN"
      ],
      "id": "Klipper.SET_PIN[0]",
      "parameters": [
        {
          "description": "",
          "label": "PIN=config_name",
          "optional": false,
          "tag": "PIN",
          "values": []
        },
        {
          "description": "",
          "label": "VALUE=<value>",
          "optional": false,
          "tag": "VALUE",
          "values": []
        }
      ],
      "related": [],
      "source": "Klipper",
      "title": "[output_pin]",
      "url": "https://www.klipper3d.org/G-Codes.html#set_pin"
    },
    {
      "brief": "This command works similarly to output_pin SET_PIN commands. The command here supports setting an explicit cycle time using the CYCLE_TIME parameter (specified in seconds). Note that the CYCLE_TIME parameter is not stored between SET_PIN commands (any SET_PIN command without an explicit CYCLE_TIME parameter will use the cycle_time specified in the pwm_cycle_time config section).",
      "codes": [
        "SET_PIN"
      ],
      "id": "Klipper.SET_PIN[1]",
      "parameters": [
        {
          "description": "",
          "label": "PIN=config_name",
          "optional": false,
          "tag": "PIN",
          "values": []
        },
        {
          "description": "",
          "label": "VALUE=<value>",
          "optional": false,
          "tag": "VALUE",
          "values": []
        },
        {
          "description": "",
          "label": "[CYCLE_TIME=<cycle_time>]",
          "optional": true,
          "tag": "CYCLE_TIME",
          "values": []
        }
      ],
      "related": [],
      "source": "Klipper",
      "title": "[pwm_cycle_time]",
      "url": "https://www.klipper3d.org/G-Codes.html#set_pin_1"
    }
  ],
  "SET_PRESSURE_ADVANCE": [
    {
      "brief": "Set pressure advance parameters of an extruder stepper (as defined in an extruder or extruder_stepper config section). If EXTRUDER is not specified, it defaults to the stepper defined in the active hotend.",
      "codes": [
        "SET_PRESSURE_ADVANCE"
      ],
      "id": "Klipper.SET_PRESSURE_ADVANCE[0]",
      "parameters": [
        {
          "description": "",
          "label": "[EXTRUDER=<config_name>]",
          "optional": true,
          "tag": "EXTRUDER",
          "values": []
        },
        {
          "description": "",
          "label": "[ADVANCE=<pressure_advance>]",
          "optional": true,
          "tag": "ADVANCE",
          "values": []
        },
        {
          "description": "",
          "label": "[SMOOTH_TIME=<pressure_advance_smooth_time>]",
          "optional": true,
          "tag": "SMOOTH_TIME",
          "values": []
        }
      ],
      "related": [],
      "source": "Klipper",
      "title": "[extruder]",
      "url": "https://www.klipper3d.org/G-Codes.html#set_pressure_advance"
    }
  ],
  "SET_PRINT_STATS_INFO": [
    {
      "brief": "Pass slicer info like layer act and total to Klipper. Add SET_PRINT_STATS_INFO [TOTAL_LAYER=<total_layer_count>] to your slicer start gcode section and SET_PRINT_STATS_INFO [CURRENT_LAYER= <current_layer>] at the layer change gcode section to pass layer information from your slicer to Klipper.",
      "codes": [
        "SET_PRINT_STATS_INFO"
      ],
      "id": "Klipper.SET_PRINT_STATS_INFO[0]",
      "parameters": [
        {
          "description": "",
          "label": "[TOTAL_LAYER=<total_layer_count>]",
          "optional": true,
          "tag": "TOTAL_LAYER",
          "values": []
        },
        {
          "description": "",
          "label": "[CURRENT_LAYER=",
          "optional": true,
          "tag": "CURRENT_LAYER",
          "values": []
        },
        {
          "description": "",
          "label": "<current_layer>]",
          "optional": true,
          "tag": "current_layer",
          "values": []
        }
      ],
      "related": [],
      "source": "Klipper",
      "title": "[print_stats]",
      "url": "https://www.klipper3d.org/G-Codes.html#set_print_stats_info"
    }
  ],
  "SET_RETRACTION": [
    {
      "brief": "Adjust the parameters used by firmware retraction. RETRACT_LENGTH determines the length of filament to retract and unretract. The speed of retraction is adjusted via RETRACT_SPEED, and is typically set relatively high. The speed of unretraction is adjusted via UNRETRACT_SPEED, and is not particularly critical, although often lower than RETRACT_SPEED. In some cases it is useful to add a small amount of additional length on unretraction, and this is set via UNRETRACT_EXTRA_LENGTH. SET_RETRACTION is commonly set as part of slicer per-filament configuration, as different filaments require different parameter settings.",
      "codes": [
        "SET_RETRACTION"
      ],
      "id": "Klipper.SET_RETRACTION[0]",
      "parameters": [
        {
          "description": "",
          "label": "[RETRACT_LENGTH=<mm>]",
          "optional": true,
          "tag": "RETRACT_LENGTH",
          "values": []
        },
        {
          "description": "",
          "label": "[RETRACT_SPEED=<mm/s>]",
          "optional": true,
          "tag": "RETRACT_SPEED",
          "values": []
        },
        {
          "description": "",
          "label": "[UNRETRACT_EXTRA_LENGTH=<mm>]",
          "optional": true,
          "tag": "UNRETRACT_EXTRA_LENGTH",
          "values": []
        },
        {
          "description": "",
          "label": "[UNRETRACT_SPEED=<mm/s>]",
          "optional": true,
          "tag": "UNRETRACT_SPEED",
          "values": []
        }
      ],
      "related": [],
      "source": "Klipper",
      "title": "[firmware_retraction]",
      "url": "https://www.klipper3d.org/G-Codes.html#set_retraction"
    }
  ],
  "SET_SERVO": [
    {
      "brief": "Set the servo position to the given angle (in degrees) or pulse width (in seconds). Use WIDTH=0 to disable the servo output.",
      "codes": [
        "SET_SERVO"
      ],
      "id": "Klipper.SET_SERVO[0]",
      "parameters": [
        {
          "description": "",
          "label": "SERVO=config_name",
          "optional": false,
          "tag": "SERVO",
          "values": []
        },
        {
          "description": "",
          "label": "[ANGLE=<degrees>",
          "optional": true,
          "tag": "ANGLE",
          "values": []
        },
        {
          "description": "",
          "label": "|",
          "optional": false,
          "tag": "|",
          "values": []
        },
        {
          "description": "",
          "label": "WIDTH=<seconds>]",
          "optional": true,
          "tag": "WIDTH",
          "values": []
        }
      ],
      "related": [],
      "source": "Klipper",
      "title": "[servo]",
      "url": "https://www.klipper3d.org/G-Codes.html#set_servo"
    }
  ],
  "SET_SKEW": [
    {
      "brief": "Configures the [skew_correction] module with measurements (in mm) taken from a calibration print. One may enter measurements for any combination of planes, planes not entered will retain their current value. If CLEAR=1 is entered then all skew correction will be disabled.",
      "codes": [
        "SET_SKEW"
      ],
      "id": "Klipper.SET_SKEW[0]",
      "parameters": [
        {
          "description": "",
          "label": "[XY=<ac_length,bd_length,ad_length>]",
          "optional": true,
          "tag": "XY",
          "values": []
        },
        {
          "description": "",
          "label": "[XZ=<ac,bd,ad>]",
          "optional": true,
          "tag": "XZ",
          "values": []
        },
        {
          "description": "",
          "label": "[YZ=<ac,bd,ad>]",
          "optional": true,
          "tag": "YZ",
          "values": []
        },
        {
          "description": "",
          "label": "[CLEAR=<0|1>]",
          "optional": true,
          "tag": "CLEAR",
          "values": []
        }
      ],
      "related": [],
      "source": "Klipper",
      "title": "[skew_correction]",
      "url": "https://www.klipper3d.org/G-Codes.html#set_skew"
    }
  ],
  "SET_SMART_EFFECTOR": [
    {
      "brief": "Set the Smart Effector parameters. When SENSITIVITY is specified, the respective value is written to the SmartEffector EEPROM (requires control_pin to be provided). Acceptable <sensitivity> values are 0..255, the default is 50. Lower values require less nozzle contact force to trigger (but there is a higher risk of false triggering due to vibrations during probing), and higher values reduce false triggering (but require larger contact force to trigger). Since the sensitivity is written to EEPROM, it is preserved after the shutdown, and so it does not need to be configured on every printer startup. ACCEL and RECOVERY_TIME allow to override the corresponding parameters at run-time, see the config section of Smart Effector for more info on those parameters.",
      "codes": [
        "SET_SMART_EFFECTOR"
      ],
      "id": "Klipper.SET_SMART_EFFECTOR[0]",
      "parameters": [
        {
          "description": "",
          "label": "[SENSITIVITY=<sensitivity>]",
          "optional": true,
          "tag": "SENSITIVITY",
          "values": []
        },
        {
          "description": "",
          "label": "[ACCEL=<accel>]",
          "optional": true,
          "tag": "ACCEL",
          "values": []
        },
        {
          "description": "",
          "label": "[RECOVERY_TIME=<time>]",
          "optional": true,
          "tag": "RECOVERY_TIME",
          "values": []
        }
      ],
      "related": [],
      "source": "Klipper",
      "title": "[smart_effector]",
      "url": "https://www.klipper3d.org/G-Codes.html#set_smart_effector"
    }
  ],
  "SET_STEPPER_CARRIAGES": [
    {
      "brief": "Set or update the stepper carriages. <stepper_name> must reference an existing stepper defined in printer.cfg, and <carriages> describes the carriages the stepper moves. See Generic Cartesian Kinematics for a more detailed overview of the carriages parameter in the stepper configuration section. Note that it is only possible to change the coefficients or signs of the carriages with this command, but a user cannot add or remove the carriages that the stepper controls.",
      "codes": [
        "SET_STEPPER_CARRIAGES"
      ],
      "id": "Klipper.SET_STEPPER_CARRIAGES[0]",
      "parameters": [
        {
          "description": "",
          "label": "STEPPER=<stepper_name>",
          "optional": false,
          "tag": "STEPPER",
          "values": []
        },
        {
          "description": "",
          "label": "CARRIAGES=<carriages>",
          "optional": false,
          "tag": "CARRIAGES",
          "values": []
        },
        {
          "description": "",
          "label": "[DISABLE_CHECKS=[0|1]]",
          "optional": true,
          "tag": "DISABLE_CHECKS",
          "values": []
        }
      ],
      "related": [],
      "source": "Klipper",
      "title": "[generic_cartesian]",
      "url": "https://www.klipper3d.org/G-Codes.html#set_stepper_carriages"
    }
  ],
  "SET_STEPPER_ENABLE": [
    {
      "brief": "Enable or disable only the given stepper. This is a diagnostic and debugging tool and must be used with care. Disabling an axis motor does not reset the homing information. Manually moving a disabled stepper may cause the machine to operate the motor outside of safe limits. This can lead to damage to axis components, hot ends, and print surface.",
      "codes": [
        "SET_STEPPER_ENABLE"
      ],
      "id": "Klipper.SET_STEPPER_ENABLE[0]",
      "parameters": [
        {
          "description": "",
          "label": "STEPPER=<config_name>",
          "optional": false,
          "tag": "STEPPER",
          "values": []
        },
        {
          "description": "",
          "label": "ENABLE=[0|1]",
          "optional": false,
          "tag": "ENABLE",
          "values": []
        }
      ],
      "related": [],
      "source": "Klipper",
      "title": "[stepper_enable]",
      "url": "https://www.klipper3d.org/G-Codes.html#set_stepper_enable"
    }
  ],
  "SET_TEMPERATURE_FAN_TARGET": [
    {
      "brief": "Sets the target temperature for a temperature_fan. If a target is not supplied, it is set to the specified temperature in the config file. If speeds are not supplied, no change is applied.",
      "codes": [
        "SET_TEMPERATURE_FAN_TARGET"
      ],
      "id": "Klipper.SET_TEMPERATURE_FAN_TARGET[0]",
      "parameters": [
        {
          "description": "",
          "label": "temperature_fan=<temperature_fan_name>",
          "optional": false,
          "tag": "temperature_fan",
          "values": []
        },
        {
          "description": "",
          "label": "[target=<target_temperature>]",
          "optional": true,
          "tag": "target",
          "values": []
        },
        {
          "description": "",
          "label": "[min_speed=<min_speed>]",
          "optional": true,
          "tag": "min_speed",
          "values": []
        },
        {
          "description": "",
          "label": "[max_speed=<max_speed>]",
          "optional": true,
          "tag": "max_speed",
          "values": []
        }
      ],
      "related": [],
      "source": "Klipper",
      "title": "[temperature_fan]",
      "url": "https://www.klipper3d.org/G-Codes.html#set_temperature_fan_target"
    }
  ],
  "SET_TMC_CURRENT": [
    {
      "brief": "This will adjust the run and hold currents of the TMC driver. HOLDCURRENT is not applicable to tmc2660 drivers. When used on a driver which has the globalscaler field (tmc5160 and tmc2240), if StealthChop2 is used, the stepper must be held at standstill for >130ms so that the driver executes the AT#1 calibration.",
      "codes": [
        "SET_TMC_CURRENT"
      ],
      "id": "Klipper.SET_TMC_CURRENT[0]",
      "parameters": [
        {
          "description": "",
          "label": "STEPPER=<name>",
          "optional": false,
          "tag": "STEPPER",
          "values": []
        },
        {
          "description": "",
          "label": "CURRENT=<amps>",
          "optional": false,
          "tag": "CURRENT",
          "values": []
        },
        {
          "description": "",
          "label": "HOLDCURRENT=<amps>",
          "optional": false,
          "tag": "HOLDCURRENT",
          "values": []
        }
      ],
      "related": [],
      "source": "Klipper",
      "title": "[tmcXXXX]",
      "url": "https://www.klipper3d.org/G-Codes.html#set_tmc_current"
    }
  ],
  "SET_TMC_FIELD": [
    {
      "brief": "This will alter the value of the specified register field of the TMC driver. This command is intended for low-level diagnostics and debugging only because changing the fields during run-time can lead to undesired and potentially dangerous behavior of your printer. Permanent changes should be made using the printer configuration file instead. No sanity checks are performed for the given values. A VELOCITY can also be specified instead of a VALUE. This velocity is converted to the 20bit TSTEP based value representation. Only use the VELOCITY argument for fields that represent velocities.",
      "codes": [
        "SET_TMC_FIELD"
      ],
      "id": "Klipper.SET_TMC_FIELD[0]",
      "parameters": [
        {
          "description": "",
          "label": "STEPPER=<name>",
          "optional": false,
          "tag": "STEPPER",
          "values": []
        },
        {
          "description": "",
          "label": "FIELD=<field>",
          "optional": false,
          "tag": "FIELD",
          "values": []
        },
        {
          "description": "",
          "label": "VALUE=<value>",
          "optional": false,
          "tag": "VALUE",
          "values": []
        },
        {
          "description": "",
          "label": "VELOCITY=<value>",
          "optional": false,
          "tag": "VELOCITY",
          "values": []
        }
      ],
      "related": [],
      "source": "Klipper",
      "title": "[tmcXXXX]",
      "url": "https://www.klipper3d.org/G-Codes.html#set_tmc_field"
    }
  ],
  "SET_VELOCITY_LIMIT": [
    {
      "brief": "This command can alter the velocity limits that were specified in the printer config file. See the printer config section for a description of each parameter.",
      "codes": [
        "SET_VELOCITY_LIMIT"
      ],
      "id": "Klipper.SET_VELOCITY_LIMIT[0]",
      "parameters": [
        {
          "description": "",
          "label": "[VELOCITY=<value>]",
          "optional": true,
          "tag": "VELOCITY",
          "values": []
        },
        {
          "description": "",
          "label": "[ACCEL=<value>]",
          "optional": true,
          "tag": "ACCEL",
          "values": []
        },
        {
          "description": "",
          "label": "[MINIMUM_CRUISE_RATIO=<value>]",
          "optional": true,
          "tag": "MINIMUM_CRUISE_RATIO",
          "values": []
        },
        {
          "description": "",
          "label": "[SQUARE_CORNER_VELOCITY=<value>]",
          "optional": true,
          "tag": "SQUARE_CORNER_VELOCITY",
          "values": []
        }
      ],
      "related": [],
      "source": "Klipper",
      "title": "[toolhead]",
      "url": "https://www.klipper3d.org/G-Codes.html#set_velocity_limit"
    }
  ],
  "SET_Z_THERMAL_ADJUST": [
    {
      "brief": "Enable or disable the Z thermal adjustment with ENABLE. Disabling does not remove any adjustment already applied, but will freeze the current adjustment value - this prevents potentially unsafe downward Z movement. Re-enabling can potentially cause upward tool movement as the adjustment is updated and applied. TEMP_COEFF allows run-time tuning of the adjustment temperature coefficient (i.e. the TEMP_COEFF config parameter). TEMP_COEFF values are not saved to the config. REF_TEMP manually overrides the reference temperature typically set during homing (for use in e.g. non-standard homing routines) - will be reset automatically upon homing.",
      "codes": [
        "SET_Z_THERMAL_ADJUST"
      ],
      "id": "Klipper.SET_Z_THERMAL_ADJUST[0]",
      "parameters": [
        {
          "description": "",
          "label": "[ENABLE=<0:1>]",
          "optional": true,
          "tag": "ENABLE",
          "values": []
        },
        {
          "description": "",
          "label": "[TEMP_COEFF=<value>]",
          "optional": true,
          "tag": "TEMP_COEFF",
          "values": []
        },
        {
          "description": "",
          "label": "[REF_TEMP=<value>]",
          "optional": true,
          "tag": "REF_TEMP",
          "values": []
        }
      ],
      "related": [],
      "source": "Klipper",
      "title": "[z_thermal_adjust]",
      "url": "https://www.klipper3d.org/G-Codes.html#set_z_thermal_adjust"
    }
  ],
  "SHAPER_CALIBRATE": [
    {
      "brief": "Similarly to TEST_RESONANCES, runs the resonance test as configured, and tries to find the optimal parameters for the input shaper for the requested axis (or both X and Y axes if AXIS parameter is unset). If MAX_SMOOTHING is unset, its value is taken from [resonance_tester] section, with the default being unset. See the Max smoothing of the measuring resonances guide for more information on the use of this feature. The results of the tuning are printed to the console, and the frequency responses and the different input shapers values are written to a CSV file(s) /tmp/calibration_data_<axis>_<name>.csv. Unless specified, NAME defaults to the current time in \"YYYYMMDD_HHMMSS\" format. Note that the suggested input shaper parameters can be persisted in the config by issuing SAVE_CONFIG command, and if [input_shaper] was already enabled previously, these parameters take effect immediately.",
      "codes": [
        "SHAPER_CALIBRATE"
      ],
      "id": "Klipper.SHAPER_CALIBRATE[0]",
      "parameters": [
        {
          "description": "",
          "label": "[AXIS=<axis>]",
          "optional": true,
          "tag": "AXIS",
          "values": []
        },
        {
          "description": "",
          "label": "[NAME=<name>]",
          "optional": true,
          "tag": "NAME",
          "values": []
        },
        {
          "description": "",
          "label": "[FREQ_START=<min_freq>]",
          "optional": true,
          "tag": "FREQ_START",
          "values": []
        },
        {
          "description": "",
          "label": "[FREQ_END=<max_freq>]",
          "optional": true,
          "tag": "FREQ_END",
          "values": []
        },
        {
          "description": "",
          "label": "[ACCEL_PER_HZ=<accel_per_hz>][HZ_PER_SEC=<hz_per_sec>]",
          "optional": true,
          "tag": "ACCEL_PER_HZ",
          "values": []
        },
        {
          "description": "",
          "label": "[CHIPS=<chip_name>]",
          "optional": true,
          "tag": "CHIPS",
          "values": []
        },
        {
          "description": "",
          "label": "[MAX_SMOOTHING=<max_smoothing>]",
          "optional": true,
          "tag": "MAX_SMOOTHING",
          "values": []
        },
        {
          "description": "",
          "label": "[INPUT_SHAPING=<0:1>]",
          "optional": true,
          "tag": "INPUT_SHAPING",
          "values": []
        }
      ],
      "related": [],
      "source": "Klipper",
      "title": "[resonance_tester]",
      "url": "https://www.klipper3d.org/G-Codes.html#shaper_calibrate"
    }
  ],
  "SKEW_PROFILE": [
    {
      "brief": "Profile management for skew_correction. LOAD will restore skew state from the profile matching the supplied name. SAVE will save the current skew state to a profile matching the supplied name. Remove will delete the profile matching the supplied name from persistent memory. Note that after SAVE or REMOVE operations have been run the SAVE_CONFIG gcode must be run to make the changes to persistent memory permanent.",
      "codes": [
        "SKEW_PROFILE"
      ],
      "id": "Klipper.SKEW_PROFILE[0]",
      "parameters": [
        {
          "description": "",
          "label": "[LOAD=<name>]",
          "optional": true,
          "tag": "LOAD",
          "values": []
        },
        {
          "description": "",
          "label": "[SAVE=<name>]",
          "optional": true,
          "tag": "SAVE",
          "values": []
        },
        {
          "description": "",
          "label": "[REMOVE=<name>]",
          "optional": true,
          "tag": "REMOVE",
          "values": []
        }
      ],
      "related": [],
      "source": "Klipper",
      "title": "[skew_correction]",
      "url": "https://www.klipper3d.org/G-Codes.html#skew_profile"
    }
  ],
  "STATUS": [
    {
      "brief": "Report the Klipper host software status.",
      "codes": [
        "STATUS"
      ],
      "id": "Klipper.STATUS[0]",
      "parameters": [],
      "related": [],
      "source": "Klipper",
      "title": "[gcode]",
      "url": "https://www.klipper3d.org/G-Codes.html#status"
    }
  ],
  "STEPPER_BUZZ": [
    {
      "brief": "Move the given stepper forward one mm and then backward one mm, repeated 10 times. This is a diagnostic tool to help verify stepper connectivity.",
      "codes": [
        "STEPPER_BUZZ"
      ],
      "id": "Klipper.STEPPER_BUZZ[0]",
      "parameters": [
        {
          "description": "",
          "label": "STEPPER=<config_name>",
          "optional": false,
          "tag": "STEPPER",
          "values": []
        }
      ],
      "related": [],
      "source": "Klipper",
      "title": "[force_move]",
      "url": "https://www.klipper3d.org/G-Codes.html#stepper_buzz"
    }
  ],
  "SYNC_EXTRUDER_MOTION": [
    {
      "brief": "This command will cause the stepper specified by EXTRUDER (as defined in an extruder or extruder_stepper config section) to become synchronized to the movement of an extruder specified by MOTION_QUEUE (as defined in an extruder config section). If MOTION_QUEUE is an empty string then the stepper will be desynchronized from all extruder movement.",
      "codes": [
        "SYNC_EXTRUDER_MOTION"
      ],
      "id": "Klipper.SYNC_EXTRUDER_MOTION[0]",
      "parameters": [
        {
          "description": "",
          "label": "EXTRUDER=<name>",
          "optional": false,
          "tag": "EXTRUDER",
          "values": []
        },
        {
          "description": "",
          "label": "MOTION_QUEUE=<name>",
          "optional": false,
          "tag": "MOTION_QUEUE",
          "values": []
        }
      ],
      "related": [],
      "source": "Klipper",
      "title": "[extruder]",
      "url": "https://www.klipper3d.org/G-Codes.html#sync_extruder_motion"
    }
  ],
  "TEMPERATURE_PROBE_CALIBRATE": [
    {
      "brief": "Initiates probe drift calibration for eddy current based probes. The TARGET is a target temperature for the last sample. When the temperature recorded during a sample exceeds the TARGET calibration will complete. The STEP parameter sets temperature delta (in C) between samples. After a sample has been taken, this delta is used to schedule a call to TEMPERATURE_PROBE_NEXT. The default STEP is 2. The METHOD only supports tap as an option, if specified, probing will be automated.",
      "codes": [
        "TEMPERATURE_PROBE_CALIBRATE"
      ],
      "id": "Klipper.TEMPERATURE_PROBE_CALIBRATE[0]",
      "parameters": [
        {
          "description": "",
          "label": "[PROBE=<probe",
          "optional": true,
          "tag": "PROBE",
          "values": []
        },
        {
          "description": "",
          "label": "name>]",
          "optional": true,
          "tag": "name",
          "values": []
        },
        {
          "description": "",
          "label": "[TARGET=<value>]",
          "optional": true,
          "tag": "TARGET",
          "values": []
        },
        {
          "description": "",
          "label": "[STEP=<value>]",
          "optional": true,
          "tag": "STEP",
          "values": []
        },
        {
          "description": "",
          "label": "[MANUAL_METHOD=<method>]",
          "optional": true,
          "tag": "MANUAL_METHOD",
          "values": []
        }
      ],
      "related": [],
      "source": "Klipper",
      "title": "[temperature_probe]",
      "url": "https://www.klipper3d.org/G-Codes.html#temperature_probe_calibrate"
    }
  ],
  "TEMPERATURE_PROBE_COMPLETE": [
    {
      "brief": "Can be used to end calibration and save the current result before the TARGET temperature is reached. This command is only available during calibration.",
      "codes": [
        "TEMPERATURE_PROBE_COMPLETE"
      ],
      "id": "Klipper.TEMPERATURE_PROBE_COMPLETE[0]",
      "parameters": [],
      "related": [],
      "source": "Klipper",
      "title": "[temperature_probe]",
      "url": "https://www.klipper3d.org/G-Codes.html#temperature_probe_complete"
    }
  ],
  "TEMPERATURE_PROBE_NEXT": [
    {
      "brief": "After calibration has started this command is run to take the next sample. It is automatically scheduled to run when the delta specified by STEP has been reached, however its also possible to manually run this command to force a new sample. This command is only available during calibration.",
      "codes": [
        "TEMPERATURE_PROBE_NEXT"
      ],
      "id": "Klipper.TEMPERATURE_PROBE_NEXT[0]",
      "parameters": [],
      "related": [],
      "source": "Klipper",
      "title": "[temperature_probe]",
      "url": "https://www.klipper3d.org/G-Codes.html#temperature_probe_next"
    }
  ],
  "TEMPERATURE_WAIT": [
    {
      "brief": "Wait until the given temperature sensor is at or above the supplied MINIMUM and/or at or below the supplied MAXIMUM.",
      "codes": [
        "TEMPERATURE_WAIT"
      ],
      "id": "Klipper.TEMPERATURE_WAIT[0]",
      "parameters": [
        {
          "description": "",
          "label": "SENSOR=<config_name>",
          "optional": false,
          "tag": "SENSOR",
          "values": []
        },
        {
          "description": "",
          "label": "[MINIMUM=<target>]",
          "optional": true,
          "tag": "MINIMUM",
          "values": []
        },
        {
          "description": "",
          "label": "[MAXIMUM=<target>]",
          "optional": true,
          "tag": "MAXIMUM",
          "values": []
        }
      ],
      "related": [],
      "source": "Klipper",
      "title": "[heaters]",
      "url": "https://www.klipper3d.org/G-Codes.html#temperature_wait"
    }
  ],
  "TEST_RESONANCES": [
    {
      "brief": "Runs the resonance test in all configured probe points for the requested \"axis\" and measures the acceleration using the accelerometer chips configured for the respective axis. \"axis\" can either be X, Y or Z, or specify an arbitrary direction as AXIS=dx,dy[,dz], where dx, dy, dz are floating point numbers defining a direction vector (e.g. AXIS=X, AXIS=Y, or AXIS=1,-1 to define a diagonal direction in XY plane, or AXIS=0,1,1 to define a direction in YZ plane). Note that AXIS=dx,dy and AXIS=-dx,-dy is equivalent. chip_name can be one or more configured accel chips, delimited with comma, for example CHIPS=\"adxl345, adxl345 rpi\". If POINT is specified it will override the point(s) configured in [resonance_tester]. If INPUT_SHAPING=0 or not set(default), disables input shaping for the resonance testing, because it is not valid to run the resonance testing with the input shaper enabled. OUTPUT parameter is a comma-separated list of which outputs will be written. If raw_data is requested, then the raw accelerometer data is written into a file or a series of files /tmp/raw_data_<axis>_[<chip_name>_][<point>_]<name>.csv with (<point>_ part of the name generated only if more than 1 probe point is configured or POINT is specified). If resonances is specified, the frequency response is calculated (across all probe points) and written into /tmp/resonances_<axis>_<name>.csv file. If unset, OUTPUT defaults to resonances, and NAME defaults to the current time in \"YYYYMMDD_HHMMSS\" format.",
      "codes": [
        "TEST_RESONANCES"
      ],
      "id": "Klipper.TEST_RESONANCES[0]",
      "parameters": [
        {
          "description": "",
          "label": "AXIS=<axis>",
          "optional": false,
          "tag": "AXIS",
          "values": []
        },
        {
          "description": "",
          "label": "[OUTPUT=<resonances,raw_data>]",
          "optional": true,
          "tag": "OUTPUT",
          "values": []
        },
        {
          "description": "",
          "label": "[NAME=<name>]",
          "optional": true,
          "tag": "NAME",
          "values": []
        },
        {
          "description": "",
          "label": "[FREQ_START=<min_freq>]",
          "optional": true,
          "tag": "FREQ_START",
          "values": []
        },
        {
          "description": "",
          "label": "[FREQ_END=<max_freq>]",
          "optional": true,
          "tag": "FREQ_END",
          "values": []
        },
        {
          "description": "",
          "label": "[ACCEL_PER_HZ=<accel_per_hz>]",
          "optional": true,
          "tag": "ACCEL_PER_HZ",
          "values": []
        },
        {
          "description": "",
          "label": "[HZ_PER_SEC=<hz_per_sec>]",
          "optional": true,
          "tag": "HZ_PER_SEC",
          "values": []
        },
        {
          "description": "",
          "label": "[CHIPS=<chip_name>]",
          "optional": true,
          "tag": "CHIPS",
          "values": []
        },
        {
          "description": "",
          "label": "[POINT=x,y,z]",
          "optional": true,
          "tag": "POINT",
          "values": []
        },
        {
          "description": "",
          "label": "[INPUT_SHAPING=<0:1>]",
          "optional": true,
          "tag": "INPUT_SHAPING",
          "values": []
        }
      ],
      "related": [],
      "source": "Klipper",
      "title": "[resonance_tester]",
      "url": "https://www.klipper3d.org/G-Codes.html#test_resonances"
    }
  ],
  "TUNING_TOWER": [
    {
      "brief": "A tool for tuning a parameter on each Z height during a print. The tool will run the given COMMAND with the given PARAMETER assigned to a value that varies with Z according to a formula. Use FACTOR if you will use a ruler or calipers to measure the Z height of the optimum value, or STEP_DELTA and STEP_HEIGHT if the tuning tower model has bands of discrete values as is common with temperature towers. If SKIP=<value> is specified, the tuning process doesn't begin until Z height <value> is reached, and below that the value will be set to START; in this case, the z_height used in the formulas below is actually max(z - skip, 0). There are three possible combinations of options:",
      "codes": [
        "TUNING_TOWER"
      ],
      "id": "Klipper.TUNING_TOWER[0]",
      "parameters": [
        {
          "description": "",
          "label": "COMMAND=<command>",
          "optional": false,
          "tag": "COMMAND",
          "values": []
        },
        {
          "description": "",
          "label": "PARAMETER=<name>",
          "optional": false,
          "tag": "PARAMETER",
          "values": []
        },
        {
          "description": "",
          "label": "START=<value>",
          "optional": false,
          "tag": "START",
          "values": []
        },
        {
          "description": "",
          "label": "[SKIP=<value>]",
          "optional": true,
          "tag": "SKIP",
          "values": []
        },
        {
          "description": "",
          "label": "[FACTOR=<value>",
          "optional": true,
          "tag": "FACTOR",
          "values": []
        },
        {
          "description": "",
          "label": "[BAND=<value>]]",
          "optional": true,
          "tag": "BAND",
          "values": []
        },
        {
          "description": "",
          "label": "|",
          "optional": false,
          "tag": "|",
          "values": []
        },
        {
          "description": "",
          "label": "[STEP_DELTA=<value>",
          "optional": true,
          "tag": "STEP_DELTA",
          "values": []
        },
        {
          "description": "",
          "label": "STEP_HEIGHT=<value>]",
          "optional": true,
          "tag": "STEP_HEIGHT",
          "values": []
        }
      ],
      "related": [],
      "source": "Klipper",
      "title": "[tuning_tower]",
      "url": "https://www.klipper3d.org/G-Codes.html#tuning_tower_1"
    }
  ],
  "TURN_OFF_HEATERS": [
    {
      "brief": "Turn off all heaters.",
      "codes": [
        "TURN_OFF_HEATERS"
      ],
      "id": "Klipper.TURN_OFF_HEATERS[0]",
      "parameters": [],
      "related": [],
      "source": "Klipper",
      "title": "[heaters]",
      "url": "https://www.klipper3d.org/G-Codes.html#turn_off_heaters"
    }
  ],
  "UPDATE_DELAYED_GCODE": [
    {
      "brief": "Updates the delay duration for the identified [delayed_gcode] and starts the timer for gcode execution. A value of 0 will cancel a pending delayed gcode from executing.",
      "codes": [
        "UPDATE_DELAYED_GCODE"
      ],
      "id": "Klipper.UPDATE_DELAYED_GCODE[0]",
      "parameters": [
        {
          "description": "",
          "label": "[ID=<name>]",
          "optional": true,
          "tag": "ID",
          "values": []
        },
        {
          "description": "",
          "label": "[DURATION=<seconds>]",
          "optional": true,
          "tag": "DURATION",
          "values": []
        }
      ],
      "related": [],
      "source": "Klipper",
      "title": "[delayed_gcode]",
      "url": "https://www.klipper3d.org/G-Codes.html#update_delayed_gcode"
    }
  ],
  "Z_ENDSTOP_CALIBRATE": [
    {
      "brief": "Run a helper script useful for calibrating a Z position_endstop config setting. See the MANUAL_PROBE command for details on the parameters and the additional commands available while the tool is active.",
      "codes": [
        "Z_ENDSTOP_CALIBRATE"
      ],
      "id": "Klipper.Z_ENDSTOP_CALIBRATE[0]",
      "parameters": [
        {
          "description": "",
          "label": "[SPEED=<speed>]",
          "optional": true,
          "tag": "SPEED",
          "values": []
        }
      ],
      "related": [],
      "source": "Klipper",
      "title": "[manual_probe]",
      "url": "https://www.klipper3d.org/G-Codes.html#z_endstop_calibrate"
    }
  ],
  "Z_OFFSET_APPLY_ENDSTOP": [
    {
      "brief": "Take the current Z Gcode offset (aka, babystepping), and subtract it from the stepper_z endstop_position. This acts to take a frequently used babystepping value, and \"make it permanent\". Requires a SAVE_CONFIG to take effect.",
      "codes": [
        "Z_OFFSET_APPLY_ENDSTOP"
      ],
      "id": "Klipper.Z_OFFSET_APPLY_ENDSTOP[0]",
      "parameters": [],
      "related": [],
      "source": "Klipper",
      "title": "[manual_probe]",
      "url": "https://www.klipper3d.org/G-Codes.html#z_offset_apply_endstop"
    }
  ],
  "Z_OFFSET_APPLY_PROBE": [
    {
      "brief": "Take the current Z Gcode offset (aka, babystepping), and subtract if from the probe's z_offset. This acts to take a frequently used babystepping value, and \"make it permanent\". Requires a SAVE_CONFIG to take effect.",
      "codes": [
        "Z_OFFSET_APPLY_PROBE"
      ],
      "id": "Klipper.Z_OFFSET_APPLY_PROBE[0]",
      "parameters": [],
      "related": [],
      "source": "Klipper",
      "title": "[probe]",
      "url": "https://www.klipper3d.org/G-Codes.html#z_offset_apply_probe"
    }
  ],
  "Z_TILT_ADJUST": [
    {
      "brief": "This command will probe the points specified in the config and then make independent adjustments to each Z stepper to compensate for tilt. See the PROBE command for details on the optional probe parameters. The optional RETRIES, RETRY_TOLERANCE, and HORIZONTAL_MOVE_Z values override those options specified in the config file.",
      "codes": [
        "Z_TILT_ADJUST"
      ],
      "id": "Klipper.Z_TILT_ADJUST[0]",
      "parameters": [
        {
          "description": "",
          "label": "[RETRIES=<value>]",
          "optional": true,
          "tag": "RETRIES",
          "values": []
        },
        {
          "description": "",
          "label": "[RETRY_TOLERANCE=<value>]",
          "optional": true,
          "tag": "RETRY_TOLERANCE",
          "values": []
        },
        {
          "description": "",
          "label": "[HORIZONTAL_MOVE_Z=<value>]",
          "optional": true,
          "tag": "HORIZONTAL_MOVE_Z",
          "values": []
        },
        {
          "description": "",
          "label": "[<probe_parameter>=<value>]",
          "optional": true,
          "tag": "probe_parameter",
          "values": []
        }
      ],
      "related": [],
      "source": "Klipper",
      "title": "[z_tilt]",
      "url": "https://www.klipper3d.org/G-Codes.html#z_tilt_adjust"
    }
  ]
}