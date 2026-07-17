window.__SITE_DATA__ = {
  "generatedAt": "2026-07-17T12:59:08.639536Z",
  "overview": {
    "title": "Open-X-Tactile",
    "slogan": "Advancing generalist tactile policy through a unified open data ecosystem.",
    "description": "Open-X-Tactile (OXT) is a community-scale tactile dataset initiative for cross-sensor, cross-platform robot learning. It brings together tactile datasets from different institutions and sensing setups under a shared standard, making it easier to explore existing sources and contribute new data to a growing open ecosystem."
  },
  "statistics": {
    "datasetCount": 15,
    "uniqueSensorCount": 12,
    "totalTaskCount": 398,
    "totalTrajectoryCount": 26430,
    "totalFrameCount": 17961358,
    "allSensors": [
      "ATIAxia80M20",
      "exUMI",
      "FlexivGripperTorque",
      "FrankaTorque",
      "FreeTacMan",
      "GelSightMini",
      "InspireHand",
      "MCTac",
      "SharpaWave",
      "uSkin",
      "ViTaiGF",
      "ViTaMIn"
    ],
    "allDatasetNames": [
      "exUMI",
      "FreeTacMan",
      "MotionTrans",
      "RDP",
      "RDP_Bimanual",
      "RH20TCfg5Franka",
      "RH20TCfg6ATIAxia",
      "RH20TCfg7Tactile",
      "Sharpa_FTP1",
      "Unit",
      "Unit_Bimanual",
      "VisuoTactile_D_WHEEL",
      "VisuoTactile_QINGLOONG",
      "ViTaMIn",
      "VLA_Touch"
    ],
    "sensorCollectionRows": [
      {
        "items": [
          "FrankaTorque",
          "exUMI",
          "ViTaiGF"
        ],
        "direction": "left",
        "duration": 16
      },
      {
        "items": [
          "FlexivGripperTorque",
          "ViTaMIn",
          "GelSightMini"
        ],
        "direction": "right",
        "duration": 18
      },
      {
        "items": [
          "InspireHand",
          "uSkin",
          "ATIAxia80M20"
        ],
        "direction": "left",
        "duration": 20
      },
      {
        "items": [
          "MCTac",
          "SharpaWave",
          "FreeTacMan"
        ],
        "direction": "right",
        "duration": 22
      }
    ],
    "datasetCollectionRows": [
      {
        "items": [
          "exUMI",
          "RDP_Bimanual",
          "VisuoTactile_QINGLOONG",
          "RH20TCfg6ATIAxia"
        ],
        "direction": "left",
        "duration": 20
      },
      {
        "items": [
          "RDP",
          "Unit_Bimanual",
          "MotionTrans",
          "ViTaMIn"
        ],
        "direction": "right",
        "duration": 22
      },
      {
        "items": [
          "RH20TCfg7Tactile",
          "VLA_Touch",
          "Sharpa_FTP1",
          "VisuoTactile_D_WHEEL"
        ],
        "direction": "left",
        "duration": 24
      },
      {
        "items": [
          "Unit",
          "FreeTacMan",
          "RH20TCfg5Franka"
        ],
        "direction": "right",
        "duration": 26
      }
    ],
    "dataTypeCounts": {
      "gripper": 13,
      "dexhand": 2,
      "human": 0
    },
    "sensorKindCounts": {
      "image": 11,
      "array": 1,
      "state": 6
    }
  },
  "datasets": [
    {
      "id": "MotionTrans",
      "name": "MotionTrans",
      "directory": "MotionTrans",
      "version": "1.0.0",
      "description": "Open-Sourced tactile manipulation data from MotionTrans paper, processed by FTP-1 project.",
      "type": "dexhand",
      "urls": [
        "https://www.modelscope.cn/datasets/Eureka1064/FTP-1-Dataset",
        "https://huggingface.co/datasets/MJJJJ1064/FTP-1-Dataset"
      ],
      "video": "sources/MotionTrans/video.mp4",
      "task": 29,
      "trajectory": 1768,
      "frame": 321132,
      "contact": [
        "ycb24@mails.tsinghua.edu.cn"
      ],
      "labels": [
        "ego"
      ],
      "reference": [
        {
          "label": "Paper",
          "value": "MotionTrans: Human VR Data Enable Motion-Level Learning for Robotic Manipulation Policies"
        },
        {
          "label": "Website",
          "value": "https://motiontrans.github.io/"
        },
        {
          "label": "Authors",
          "value": "Chengbo Yuan, Rui Zhou, Mengzhen Liu, Yingdong Hu, Shengjie Wang, Li Yi, Chuan Wen, Shanghang Zhang, Yang Gao."
        }
      ],
      "codeTrigger": "FTP_1_Source",
      "sensors": {
        "image": [],
        "array": [],
        "state": [
          "InspireHand"
        ]
      },
      "sensorKinds": [
        "state"
      ],
      "sensorNames": [
        "InspireHand"
      ],
      "sensorDetails": [
        {
          "name": "InspireHand",
          "kind": "state",
          "image": "sources/00_sensors/InspireHand.png"
        }
      ],
      "metadataOrder": [
        {
          "label": "Name",
          "value": "MotionTrans"
        },
        {
          "label": "Data Type",
          "value": "dexhand"
        },
        {
          "label": "Sensor State",
          "value": "InspireHand"
        },
        {
          "label": "Task",
          "value": "29"
        },
        {
          "label": "Trajectory",
          "value": "1768"
        },
        {
          "label": "Frame",
          "value": "321132"
        },
        {
          "label": "Contact",
          "value": "ycb24@mails.tsinghua.edu.cn"
        }
      ]
    },
    {
      "id": "Unit",
      "name": "Unit",
      "directory": "Unit",
      "version": "1.0.0",
      "description": "Open-Sourced tactile manipulation data from UniT paper, processed by FTP-1 project.",
      "type": "gripper",
      "urls": [
        "https://www.modelscope.cn/datasets/Eureka1064/FTP-1-Dataset",
        "https://huggingface.co/datasets/MJJJJ1064/FTP-1-Dataset"
      ],
      "video": "sources/Unit/video.mp4",
      "task": 1,
      "trajectory": 170,
      "frame": 38585,
      "contact": [
        "ycb24@mails.tsinghua.edu.cn"
      ],
      "labels": [],
      "reference": [
        {
          "label": "Paper",
          "value": "UniT: Data Efficient Tactile Representation with Generalization to Unseen Objects"
        },
        {
          "label": "Website",
          "value": "https://zhengtongxu.github.io/unit-website/"
        },
        {
          "label": "Authors",
          "value": "Zhengtong Xu, Raghava Uppuluri, Xinwei Zhang, Cael Fitch, Philip Glen Crandall, Wan Shou, Dongyi Wang, Yu She."
        }
      ],
      "codeTrigger": "FTP_1_Source",
      "sensors": {
        "image": [
          "GelSightMini"
        ],
        "array": [],
        "state": []
      },
      "sensorKinds": [
        "image"
      ],
      "sensorNames": [
        "GelSightMini"
      ],
      "sensorDetails": [
        {
          "name": "GelSightMini",
          "kind": "image",
          "image": "sources/00_sensors/GelSightMini.png"
        }
      ],
      "metadataOrder": [
        {
          "label": "Name",
          "value": "Unit"
        },
        {
          "label": "Data Type",
          "value": "gripper"
        },
        {
          "label": "Sensor Image",
          "value": "GelSightMini"
        },
        {
          "label": "Task",
          "value": "1"
        },
        {
          "label": "Trajectory",
          "value": "170"
        },
        {
          "label": "Frame",
          "value": "38585"
        },
        {
          "label": "Contact",
          "value": "ycb24@mails.tsinghua.edu.cn"
        }
      ]
    },
    {
      "id": "RH20TCfg5Franka",
      "name": "RH20TCfg5Franka",
      "directory": "RH20TCfg5Franka",
      "version": "1.0.0",
      "description": "Open-Sourced tactile manipulation data from RH20T paper, processed by FTP-1 project.",
      "type": "gripper",
      "urls": [
        "https://www.modelscope.cn/datasets/Eureka1064/FTP-1-Dataset",
        "https://huggingface.co/datasets/MJJJJ1064/FTP-1-Dataset"
      ],
      "video": "sources/RH20TCfg5Franka/video.mp4",
      "task": 95,
      "trajectory": 753,
      "frame": 450888,
      "contact": [
        "ycb24@mails.tsinghua.edu.cn"
      ],
      "labels": [],
      "reference": [
        {
          "label": "Paper",
          "value": "RH20T: A Comprehensive Robotic Dataset for Learning Diverse Skills in One-Shot"
        },
        {
          "label": "Website",
          "value": "https://rh20t.github.io/"
        },
        {
          "label": "Authors",
          "value": "Hao-Shu Fang, Hongjie Fang, Zhenyu Tang, Jirong Liu, Chenxi Wang, Junbo Wang, Haoyi Zhu, Cewu Lu."
        }
      ],
      "codeTrigger": "FTP_1_Source",
      "sensors": {
        "image": [],
        "array": [],
        "state": [
          "FrankaTorque"
        ]
      },
      "sensorKinds": [
        "state"
      ],
      "sensorNames": [
        "FrankaTorque"
      ],
      "sensorDetails": [
        {
          "name": "FrankaTorque",
          "kind": "state",
          "image": "sources/00_sensors/FrankaTorque.png"
        }
      ],
      "metadataOrder": [
        {
          "label": "Name",
          "value": "RH20TCfg5Franka"
        },
        {
          "label": "Data Type",
          "value": "gripper"
        },
        {
          "label": "Sensor State",
          "value": "FrankaTorque"
        },
        {
          "label": "Task",
          "value": "95"
        },
        {
          "label": "Trajectory",
          "value": "753"
        },
        {
          "label": "Frame",
          "value": "450888"
        },
        {
          "label": "Contact",
          "value": "ycb24@mails.tsinghua.edu.cn"
        }
      ]
    },
    {
      "id": "SharpaNorth_FTP1",
      "name": "Sharpa_FTP1",
      "directory": "SharpaNorth_FTP1",
      "version": "1.0.0",
      "description": "Open-Sourced tactile manipulation data with Sharpa North Robot from FTP-1 paper, processed by FTP-1 project.",
      "type": "dexhand",
      "urls": [
        "https://www.modelscope.cn/datasets/Eureka1064/FTP-1-Dataset",
        "https://huggingface.co/datasets/MJJJJ1064/FTP-1-Dataset"
      ],
      "video": "sources/SharpaNorth_FTP1/video.mp4",
      "task": 12,
      "trajectory": 9328,
      "frame": 7902778,
      "contact": [
        "ycb24@mails.tsinghua.edu.cn"
      ],
      "labels": [
        "ego"
      ],
      "reference": [
        {
          "label": "Paper",
          "value": "FTP-1: A Generalist Foundation Tactile Policy Across Tactile Sensors for Contact-Rich Manipulation"
        },
        {
          "label": "Website",
          "value": "https://ftp1-policy.github.io/"
        },
        {
          "label": "Authors",
          "value": "Chengbo Yuan, Zicheng Zhang, Mingjie Zhou, Wendi Chen, Yi Wang, Dantong Niu, Shuo Wang, Hui Zhang, Wenkang Zhang, Yingdong Hu, Yuanqing Gong, Wanli Xing, Chuan Wen, Cewu Lu, Yang Gao."
        }
      ],
      "codeTrigger": "FTP_1_Source",
      "sensors": {
        "image": [
          "SharpaWave"
        ],
        "array": [],
        "state": []
      },
      "sensorKinds": [
        "image"
      ],
      "sensorNames": [
        "SharpaWave"
      ],
      "sensorDetails": [
        {
          "name": "SharpaWave",
          "kind": "image",
          "image": "sources/00_sensors/SharpaWave.png"
        }
      ],
      "metadataOrder": [
        {
          "label": "Name",
          "value": "Sharpa_FTP1"
        },
        {
          "label": "Data Type",
          "value": "dexhand"
        },
        {
          "label": "Sensor Image",
          "value": "SharpaWave"
        },
        {
          "label": "Task",
          "value": "12"
        },
        {
          "label": "Trajectory",
          "value": "9328"
        },
        {
          "label": "Frame",
          "value": "7902778"
        },
        {
          "label": "Contact",
          "value": "ycb24@mails.tsinghua.edu.cn"
        }
      ]
    },
    {
      "id": "RH20TCfg7Tactile",
      "name": "RH20TCfg7Tactile",
      "directory": "RH20TCfg7Tactile",
      "version": "1.0.0",
      "description": "Open-Sourced tactile manipulation data from RH20T paper, processed by FTP-1 project.",
      "type": "gripper",
      "urls": [
        "https://www.modelscope.cn/datasets/Eureka1064/FTP-1-Dataset",
        "https://huggingface.co/datasets/MJJJJ1064/FTP-1-Dataset"
      ],
      "video": "sources/RH20TCfg7Tactile/video.mp4",
      "task": 56,
      "trajectory": 896,
      "frame": 350237,
      "contact": [
        "ycb24@mails.tsinghua.edu.cn"
      ],
      "labels": [],
      "reference": [
        {
          "label": "Paper",
          "value": "RH20T: A Comprehensive Robotic Dataset for Learning Diverse Skills in One-Shot"
        },
        {
          "label": "Website",
          "value": "https://rh20t.github.io/"
        },
        {
          "label": "Authors",
          "value": "Hao-Shu Fang, Hongjie Fang, Zhenyu Tang, Jirong Liu, Chenxi Wang, Junbo Wang, Haoyi Zhu, Cewu Lu."
        }
      ],
      "codeTrigger": "FTP_1_Source",
      "sensors": {
        "image": [],
        "array": [
          "uSkin"
        ],
        "state": [
          "ATIAxia80M20"
        ]
      },
      "sensorKinds": [
        "array",
        "state"
      ],
      "sensorNames": [
        "ATIAxia80M20",
        "uSkin"
      ],
      "sensorDetails": [
        {
          "name": "uSkin",
          "kind": "array",
          "image": "sources/00_sensors/uSkin.png"
        },
        {
          "name": "ATIAxia80M20",
          "kind": "state",
          "image": "sources/00_sensors/ATIAxia80M20.png"
        }
      ],
      "metadataOrder": [
        {
          "label": "Name",
          "value": "RH20TCfg7Tactile"
        },
        {
          "label": "Data Type",
          "value": "gripper"
        },
        {
          "label": "Sensor Array",
          "value": "uSkin"
        },
        {
          "label": "Sensor State",
          "value": "ATIAxia80M20"
        },
        {
          "label": "Task",
          "value": "56"
        },
        {
          "label": "Trajectory",
          "value": "896"
        },
        {
          "label": "Frame",
          "value": "350237"
        },
        {
          "label": "Contact",
          "value": "ycb24@mails.tsinghua.edu.cn"
        }
      ]
    },
    {
      "id": "RDP",
      "name": "RDP",
      "directory": "RDP",
      "version": "1.0.0",
      "description": "Open-Sourced tactile manipulation data from RDP paper, processed by FTP-1 project.",
      "type": "gripper",
      "urls": [
        "https://www.modelscope.cn/datasets/Eureka1064/FTP-1-Dataset",
        "https://huggingface.co/datasets/MJJJJ1064/FTP-1-Dataset"
      ],
      "video": "sources/RDP/video.mp4",
      "task": 2,
      "trajectory": 140,
      "frame": 62977,
      "contact": [
        "ycb24@mails.tsinghua.edu.cn"
      ],
      "labels": [],
      "reference": [
        {
          "label": "Paper",
          "value": "Reactive Diffusion Policy: Slow-Fast Visual-Tactile Policy Learning for Contact-Rich Manipulation"
        },
        {
          "label": "Website",
          "value": "https://reactive-diffusion-policy.github.io/"
        },
        {
          "label": "Authors",
          "value": "Han Xue, Jieji Ren, Wendi Chen, Gu Zhang, Yuan Fang, Guoying Gu, Huazhe Xu, Cewu Lu."
        }
      ],
      "codeTrigger": "FTP_1_Source",
      "sensors": {
        "image": [
          "GelSightMini",
          "MCTac"
        ],
        "array": [],
        "state": [
          "FlexivGripperTorque"
        ]
      },
      "sensorKinds": [
        "image",
        "state"
      ],
      "sensorNames": [
        "FlexivGripperTorque",
        "GelSightMini",
        "MCTac"
      ],
      "sensorDetails": [
        {
          "name": "GelSightMini",
          "kind": "image",
          "image": "sources/00_sensors/GelSightMini.png"
        },
        {
          "name": "MCTac",
          "kind": "image",
          "image": "sources/00_sensors/MCTac.png"
        },
        {
          "name": "FlexivGripperTorque",
          "kind": "state",
          "image": "sources/00_sensors/FlexivGripperTorque.png"
        }
      ],
      "metadataOrder": [
        {
          "label": "Name",
          "value": "RDP"
        },
        {
          "label": "Data Type",
          "value": "gripper"
        },
        {
          "label": "Sensor Image",
          "value": "GelSightMini, MCTac"
        },
        {
          "label": "Sensor State",
          "value": "FlexivGripperTorque"
        },
        {
          "label": "Task",
          "value": "2"
        },
        {
          "label": "Trajectory",
          "value": "140"
        },
        {
          "label": "Frame",
          "value": "62977"
        },
        {
          "label": "Contact",
          "value": "ycb24@mails.tsinghua.edu.cn"
        }
      ]
    },
    {
      "id": "Unit_Bimanual",
      "name": "Unit_Bimanual",
      "directory": "Unit_Bimanual",
      "version": "1.0.0",
      "description": "Open-Sourced tactile manipulation data from UniT paper, processed by FTP-1 project.",
      "type": "gripper",
      "urls": [
        "https://www.modelscope.cn/datasets/Eureka1064/FTP-1-Dataset",
        "https://huggingface.co/datasets/MJJJJ1064/FTP-1-Dataset"
      ],
      "video": "sources/Unit_Bimanual/video.mp4",
      "task": 2,
      "trajectory": 380,
      "frame": 96248,
      "contact": [
        "ycb24@mails.tsinghua.edu.cn"
      ],
      "labels": [],
      "reference": [
        {
          "label": "Paper",
          "value": "UniT: Data Efficient Tactile Representation with Generalization to Unseen Objects"
        },
        {
          "label": "Website",
          "value": "https://zhengtongxu.github.io/unit-website/"
        },
        {
          "label": "Authors",
          "value": "Zhengtong Xu, Raghava Uppuluri, Xinwei Zhang, Cael Fitch, Philip Glen Crandall, Wan Shou, Dongyi Wang, Yu She."
        }
      ],
      "codeTrigger": "FTP_1_Source",
      "sensors": {
        "image": [
          "GelSightMini"
        ],
        "array": [],
        "state": []
      },
      "sensorKinds": [
        "image"
      ],
      "sensorNames": [
        "GelSightMini"
      ],
      "sensorDetails": [
        {
          "name": "GelSightMini",
          "kind": "image",
          "image": "sources/00_sensors/GelSightMini.png"
        }
      ],
      "metadataOrder": [
        {
          "label": "Name",
          "value": "Unit_Bimanual"
        },
        {
          "label": "Data Type",
          "value": "gripper"
        },
        {
          "label": "Sensor Image",
          "value": "GelSightMini"
        },
        {
          "label": "Task",
          "value": "2"
        },
        {
          "label": "Trajectory",
          "value": "380"
        },
        {
          "label": "Frame",
          "value": "96248"
        },
        {
          "label": "Contact",
          "value": "ycb24@mails.tsinghua.edu.cn"
        }
      ]
    },
    {
      "id": "RDP_Bimanual",
      "name": "RDP_Bimanual",
      "directory": "RDP_Bimanual",
      "version": "1.0.0",
      "description": "Open-Sourced tactile manipulation data from RDP paper, processed by FTP-1 project.",
      "type": "gripper",
      "urls": [
        "https://www.modelscope.cn/datasets/Eureka1064/FTP-1-Dataset",
        "https://huggingface.co/datasets/MJJJJ1064/FTP-1-Dataset"
      ],
      "video": "sources/RDP_Bimanual/video.mp4",
      "task": 1,
      "trajectory": 50,
      "frame": 23251,
      "contact": [
        "ycb24@mails.tsinghua.edu.cn"
      ],
      "labels": [],
      "reference": [
        {
          "label": "Paper",
          "value": "Reactive Diffusion Policy: Slow-Fast Visual-Tactile Policy Learning for Contact-Rich Manipulation"
        },
        {
          "label": "Website",
          "value": "https://reactive-diffusion-policy.github.io/"
        },
        {
          "label": "Authors",
          "value": "Han Xue, Jieji Ren, Wendi Chen, Gu Zhang, Yuan Fang, Guoying Gu, Huazhe Xu, Cewu Lu."
        }
      ],
      "codeTrigger": "FTP_1_Source",
      "sensors": {
        "image": [
          "GelSightMini",
          "MCTac"
        ],
        "array": [],
        "state": [
          "FlexivGripperTorque"
        ]
      },
      "sensorKinds": [
        "image",
        "state"
      ],
      "sensorNames": [
        "FlexivGripperTorque",
        "GelSightMini",
        "MCTac"
      ],
      "sensorDetails": [
        {
          "name": "GelSightMini",
          "kind": "image",
          "image": "sources/00_sensors/GelSightMini.png"
        },
        {
          "name": "MCTac",
          "kind": "image",
          "image": "sources/00_sensors/MCTac.png"
        },
        {
          "name": "FlexivGripperTorque",
          "kind": "state",
          "image": "sources/00_sensors/FlexivGripperTorque.png"
        }
      ],
      "metadataOrder": [
        {
          "label": "Name",
          "value": "RDP_Bimanual"
        },
        {
          "label": "Data Type",
          "value": "gripper"
        },
        {
          "label": "Sensor Image",
          "value": "GelSightMini, MCTac"
        },
        {
          "label": "Sensor State",
          "value": "FlexivGripperTorque"
        },
        {
          "label": "Task",
          "value": "1"
        },
        {
          "label": "Trajectory",
          "value": "50"
        },
        {
          "label": "Frame",
          "value": "23251"
        },
        {
          "label": "Contact",
          "value": "ycb24@mails.tsinghua.edu.cn"
        }
      ]
    },
    {
      "id": "RH20TCfg6ATIAxia",
      "name": "RH20TCfg6ATIAxia",
      "directory": "RH20TCfg6ATIAxia",
      "version": "1.0.0",
      "description": "Open-Sourced tactile manipulation data from RH20T paper, processed by FTP-1 project.",
      "type": "gripper",
      "urls": [
        "https://www.modelscope.cn/datasets/Eureka1064/FTP-1-Dataset",
        "https://huggingface.co/datasets/MJJJJ1064/FTP-1-Dataset"
      ],
      "video": "sources/RH20TCfg6ATIAxia/video.mp4",
      "task": 110,
      "trajectory": 1251,
      "frame": 669055,
      "contact": [
        "ycb24@mails.tsinghua.edu.cn"
      ],
      "labels": [],
      "reference": [
        {
          "label": "Paper",
          "value": "RH20T: A Comprehensive Robotic Dataset for Learning Diverse Skills in One-Shot"
        },
        {
          "label": "Website",
          "value": "https://rh20t.github.io/"
        },
        {
          "label": "Authors",
          "value": "Hao-Shu Fang, Hongjie Fang, Zhenyu Tang, Jirong Liu, Chenxi Wang, Junbo Wang, Haoyi Zhu, Cewu Lu."
        }
      ],
      "codeTrigger": "FTP_1_Source",
      "sensors": {
        "image": [],
        "array": [],
        "state": [
          "ATIAxia80M20"
        ]
      },
      "sensorKinds": [
        "state"
      ],
      "sensorNames": [
        "ATIAxia80M20"
      ],
      "sensorDetails": [
        {
          "name": "ATIAxia80M20",
          "kind": "state",
          "image": "sources/00_sensors/ATIAxia80M20.png"
        }
      ],
      "metadataOrder": [
        {
          "label": "Name",
          "value": "RH20TCfg6ATIAxia"
        },
        {
          "label": "Data Type",
          "value": "gripper"
        },
        {
          "label": "Sensor State",
          "value": "ATIAxia80M20"
        },
        {
          "label": "Task",
          "value": "110"
        },
        {
          "label": "Trajectory",
          "value": "1251"
        },
        {
          "label": "Frame",
          "value": "669055"
        },
        {
          "label": "Contact",
          "value": "ycb24@mails.tsinghua.edu.cn"
        }
      ]
    },
    {
      "id": "ViTaMIn",
      "name": "ViTaMIn",
      "directory": "ViTaMIn",
      "version": "1.0.0",
      "description": "Open-Sourced tactile manipulation data from ViTaMIn paper, processed by FTP-1 project.",
      "type": "gripper",
      "urls": [
        "https://www.modelscope.cn/datasets/Eureka1064/FTP-1-Dataset",
        "https://huggingface.co/datasets/MJJJJ1064/FTP-1-Dataset"
      ],
      "video": "sources/ViTaMIn/video.mp4",
      "task": 6,
      "trajectory": 747,
      "frame": 361339,
      "contact": [
        "ycb24@mails.tsinghua.edu.cn"
      ],
      "labels": [
        "umi"
      ],
      "reference": [
        {
          "label": "Paper",
          "value": "ViTaMIn: Learning Contact-Rich Tasks Through Robot-Free Visuo-Tactile Manipulation Interface"
        },
        {
          "label": "Website",
          "value": "https://chuanyune.github.io/ViTaMIn_page/"
        },
        {
          "label": "Authors",
          "value": "Fangchen Liu, Chuanyu Li, Yihua Qin, Jing Xu, Pieter Abbeel, Rui Chen."
        }
      ],
      "codeTrigger": "FTP_1_Source",
      "sensors": {
        "image": [
          "ViTaMIn"
        ],
        "array": [],
        "state": []
      },
      "sensorKinds": [
        "image"
      ],
      "sensorNames": [
        "ViTaMIn"
      ],
      "sensorDetails": [
        {
          "name": "ViTaMIn",
          "kind": "image",
          "image": "sources/00_sensors/ViTaMIn.png"
        }
      ],
      "metadataOrder": [
        {
          "label": "Name",
          "value": "ViTaMIn"
        },
        {
          "label": "Data Type",
          "value": "gripper"
        },
        {
          "label": "Sensor Image",
          "value": "ViTaMIn"
        },
        {
          "label": "Task",
          "value": "6"
        },
        {
          "label": "Trajectory",
          "value": "747"
        },
        {
          "label": "Frame",
          "value": "361339"
        },
        {
          "label": "Contact",
          "value": "ycb24@mails.tsinghua.edu.cn"
        }
      ]
    },
    {
      "id": "VLA_touch",
      "name": "VLA_Touch",
      "directory": "VLA_touch",
      "version": "1.0.0",
      "description": "Open-Sourced tactile manipulation data from VLA_Touch paper, processed by FTP-1 project.",
      "type": "gripper",
      "urls": [
        "https://www.modelscope.cn/datasets/Eureka1064/FTP-1-Dataset",
        "https://huggingface.co/datasets/MJJJJ1064/FTP-1-Dataset"
      ],
      "video": "sources/VLA_touch/video.mp4",
      "task": 6,
      "trajectory": 380,
      "frame": 28272,
      "contact": [
        "ycb24@mails.tsinghua.edu.cn"
      ],
      "labels": [],
      "reference": [
        {
          "label": "Paper",
          "value": "VLA-Touch: Enhancing Vision-Language-Action Models with Dual-Level Tactile Feedback"
        },
        {
          "label": "Website",
          "value": "https://jxbi1010.github.io/vla-touch-gh-pages/"
        },
        {
          "label": "Authors",
          "value": "Jianxin Bi, Kevin Yuchen Ma, Ce Hao, Mike Zheng Shou, Harold Soh."
        }
      ],
      "codeTrigger": "FTP_1_Source",
      "sensors": {
        "image": [
          "GelSightMini"
        ],
        "array": [],
        "state": []
      },
      "sensorKinds": [
        "image"
      ],
      "sensorNames": [
        "GelSightMini"
      ],
      "sensorDetails": [
        {
          "name": "GelSightMini",
          "kind": "image",
          "image": "sources/00_sensors/GelSightMini.png"
        }
      ],
      "metadataOrder": [
        {
          "label": "Name",
          "value": "VLA_Touch"
        },
        {
          "label": "Data Type",
          "value": "gripper"
        },
        {
          "label": "Sensor Image",
          "value": "GelSightMini"
        },
        {
          "label": "Task",
          "value": "6"
        },
        {
          "label": "Trajectory",
          "value": "380"
        },
        {
          "label": "Frame",
          "value": "28272"
        },
        {
          "label": "Contact",
          "value": "ycb24@mails.tsinghua.edu.cn"
        }
      ]
    },
    {
      "id": "VisuoTactile_QINGLOONG",
      "name": "VisuoTactile_QINGLOONG",
      "directory": "VisuoTactile_QINGLOONG",
      "version": "1.0.0",
      "description": "Open-Sourced tactile manipulation data from OpenLoong-Community/visuo-tactile, processed by FTP-1 project.",
      "type": "gripper",
      "urls": [
        "https://www.modelscope.cn/datasets/Eureka1064/FTP-1-Dataset",
        "https://huggingface.co/datasets/MJJJJ1064/FTP-1-Dataset"
      ],
      "video": "sources/VisuoTactile_QINGLOONG/video.mp4",
      "task": 3,
      "trajectory": 447,
      "frame": 723621,
      "contact": [
        "ycb24@mails.tsinghua.edu.cn"
      ],
      "labels": [],
      "reference": [
        {
          "label": "Paper",
          "value": "OpenLoong-Community/visual_tactile"
        },
        {
          "label": "Website",
          "value": "https://www.modelscope.cn/datasets/OpenLoong-Community/visuo-tactile"
        },
        {
          "label": "Authors",
          "value": "OpenLoong-Community"
        }
      ],
      "codeTrigger": "FTP_1_Source",
      "sensors": {
        "image": [
          "ViTaiGF"
        ],
        "array": [],
        "state": []
      },
      "sensorKinds": [
        "image"
      ],
      "sensorNames": [
        "ViTaiGF"
      ],
      "sensorDetails": [
        {
          "name": "ViTaiGF",
          "kind": "image",
          "image": "sources/00_sensors/ViTaiGF.png"
        }
      ],
      "metadataOrder": [
        {
          "label": "Name",
          "value": "VisuoTactile_QINGLOONG"
        },
        {
          "label": "Data Type",
          "value": "gripper"
        },
        {
          "label": "Sensor Image",
          "value": "ViTaiGF"
        },
        {
          "label": "Task",
          "value": "3"
        },
        {
          "label": "Trajectory",
          "value": "447"
        },
        {
          "label": "Frame",
          "value": "723621"
        },
        {
          "label": "Contact",
          "value": "ycb24@mails.tsinghua.edu.cn"
        }
      ]
    },
    {
      "id": "exUMI",
      "name": "exUMI",
      "directory": "exUMI",
      "version": "1.0.0",
      "description": "Open-Sourced tactile manipulation data from exUMI paper, processed by FTP-1 project.",
      "type": "gripper",
      "urls": [
        "https://www.modelscope.cn/datasets/Eureka1064/FTP-1-Dataset",
        "https://huggingface.co/datasets/MJJJJ1064/FTP-1-Dataset"
      ],
      "video": "sources/exUMI/video.mp4",
      "task": 8,
      "trajectory": 1660,
      "frame": 716057,
      "contact": [
        "ycb24@mails.tsinghua.edu.cn"
      ],
      "labels": [
        "umi"
      ],
      "reference": [
        {
          "label": "Paper",
          "value": "exUMI: Extensible Robot Teaching System with Action-aware Task-agnostic Tactile Representation"
        },
        {
          "label": "Website",
          "value": "https://silicx.github.io/exUMI/"
        },
        {
          "label": "Authors",
          "value": "Yue Xu, Litao Wei, Pengyu An, Qingyu Zhang, Yong-Lu Li."
        }
      ],
      "codeTrigger": "FTP_1_Source",
      "sensors": {
        "image": [
          "exUMI"
        ],
        "array": [],
        "state": []
      },
      "sensorKinds": [
        "image"
      ],
      "sensorNames": [
        "exUMI"
      ],
      "sensorDetails": [
        {
          "name": "exUMI",
          "kind": "image",
          "image": "sources/00_sensors/exUMI.png"
        }
      ],
      "metadataOrder": [
        {
          "label": "Name",
          "value": "exUMI"
        },
        {
          "label": "Data Type",
          "value": "gripper"
        },
        {
          "label": "Sensor Image",
          "value": "exUMI"
        },
        {
          "label": "Task",
          "value": "8"
        },
        {
          "label": "Trajectory",
          "value": "1660"
        },
        {
          "label": "Frame",
          "value": "716057"
        },
        {
          "label": "Contact",
          "value": "ycb24@mails.tsinghua.edu.cn"
        }
      ]
    },
    {
      "id": "VisuoTactile_D_WHEEL",
      "name": "VisuoTactile_D_WHEEL",
      "directory": "VisuoTactile_D_WHEEL",
      "version": "1.0.0",
      "description": "Open-Sourced tactile manipulation data from OpenLoong-Community/visuo-tactile, processed by FTP-1 project.",
      "type": "gripper",
      "urls": [
        "https://www.modelscope.cn/datasets/Eureka1064/FTP-1-Dataset",
        "https://huggingface.co/datasets/MJJJJ1064/FTP-1-Dataset"
      ],
      "video": "sources/VisuoTactile_D_WHEEL/video.mp4",
      "task": 23,
      "trajectory": 3445,
      "frame": 4870941,
      "contact": [
        "ycb24@mails.tsinghua.edu.cn"
      ],
      "labels": [],
      "reference": [
        {
          "label": "Paper",
          "value": "OpenLoong-Community/visual_tactile"
        },
        {
          "label": "Website",
          "value": "https://www.modelscope.cn/datasets/OpenLoong-Community/visuo-tactile"
        },
        {
          "label": "Authors",
          "value": "OpenLoong-Community"
        }
      ],
      "codeTrigger": "FTP_1_Source",
      "sensors": {
        "image": [
          "ViTaiGF"
        ],
        "array": [],
        "state": []
      },
      "sensorKinds": [
        "image"
      ],
      "sensorNames": [
        "ViTaiGF"
      ],
      "sensorDetails": [
        {
          "name": "ViTaiGF",
          "kind": "image",
          "image": "sources/00_sensors/ViTaiGF.png"
        }
      ],
      "metadataOrder": [
        {
          "label": "Name",
          "value": "VisuoTactile_D_WHEEL"
        },
        {
          "label": "Data Type",
          "value": "gripper"
        },
        {
          "label": "Sensor Image",
          "value": "ViTaiGF"
        },
        {
          "label": "Task",
          "value": "23"
        },
        {
          "label": "Trajectory",
          "value": "3445"
        },
        {
          "label": "Frame",
          "value": "4870941"
        },
        {
          "label": "Contact",
          "value": "ycb24@mails.tsinghua.edu.cn"
        }
      ]
    },
    {
      "id": "FreeTacMan",
      "name": "FreeTacMan",
      "directory": "FreeTacMan",
      "version": "1.0.0",
      "description": "Open-Sourced tactile manipulation data from FreeTacMan paper, processed by FTP-1 project.",
      "type": "gripper",
      "urls": [
        "https://www.modelscope.cn/datasets/Eureka1064/FTP-1-Dataset",
        "https://huggingface.co/datasets/MJJJJ1064/FTP-1-Dataset"
      ],
      "video": "sources/FreeTacMan/video.mp4",
      "task": 44,
      "trajectory": 5015,
      "frame": 1345977,
      "contact": [
        "ycb24@mails.tsinghua.edu.cn"
      ],
      "labels": [
        "umi"
      ],
      "reference": [
        {
          "label": "Paper",
          "value": "FreeTacMan: Robot-free Visuo-Tactile Data Collection System for Contact-rich Manipulation"
        },
        {
          "label": "Website",
          "value": "https://opendrivelab.com/FreeTacMan"
        },
        {
          "label": "Authors",
          "value": "Longyan Wu, Checheng Yu, Jieji Ren, Li Chen, Yufei Jiang, Ran Huang, Guoying Gu, Hongyang Li."
        }
      ],
      "codeTrigger": "FTP_1_Source",
      "sensors": {
        "image": [
          "FreeTacMan"
        ],
        "array": [],
        "state": []
      },
      "sensorKinds": [
        "image"
      ],
      "sensorNames": [
        "FreeTacMan"
      ],
      "sensorDetails": [
        {
          "name": "FreeTacMan",
          "kind": "image",
          "image": "sources/00_sensors/FreeTacMan.png"
        }
      ],
      "metadataOrder": [
        {
          "label": "Name",
          "value": "FreeTacMan"
        },
        {
          "label": "Data Type",
          "value": "gripper"
        },
        {
          "label": "Sensor Image",
          "value": "FreeTacMan"
        },
        {
          "label": "Task",
          "value": "44"
        },
        {
          "label": "Trajectory",
          "value": "5015"
        },
        {
          "label": "Frame",
          "value": "1345977"
        },
        {
          "label": "Contact",
          "value": "ycb24@mails.tsinghua.edu.cn"
        }
      ]
    }
  ],
  "sensors": [
    {
      "name": "MCTac",
      "file": "sources/00_sensors/MCTac.png"
    },
    {
      "name": "ViTaiGF",
      "file": "sources/00_sensors/ViTaiGF.png"
    },
    {
      "name": "GelSightMini",
      "file": "sources/00_sensors/GelSightMini.png"
    },
    {
      "name": "InspireHand",
      "file": "sources/00_sensors/InspireHand.png"
    },
    {
      "name": "ViTaMIn",
      "file": "sources/00_sensors/ViTaMIn.png"
    },
    {
      "name": "uSkin",
      "file": "sources/00_sensors/uSkin.png"
    },
    {
      "name": "FreeTacMan",
      "file": "sources/00_sensors/FreeTacMan.png"
    },
    {
      "name": "SharpaWave",
      "file": "sources/00_sensors/SharpaWave.png"
    },
    {
      "name": "FlexivGripperTorque",
      "file": "sources/00_sensors/FlexivGripperTorque.png"
    },
    {
      "name": "exUMI",
      "file": "sources/00_sensors/exUMI.png"
    },
    {
      "name": "ATIAxia80M20",
      "file": "sources/00_sensors/ATIAxia80M20.png"
    },
    {
      "name": "FrankaTorque",
      "file": "sources/00_sensors/FrankaTorque.png"
    }
  ],
  "institutions": [
    {
      "name": "SJTU",
      "file": "sources/00_institutions/SJTU.png"
    },
    {
      "name": "THU",
      "file": "sources/00_institutions/THU.png"
    },
    {
      "name": "Sharpa",
      "file": "sources/00_institutions/Sharpa.png"
    }
  ],
  "institutionRows": [
    {
      "items": [
        {
          "name": "Sharpa",
          "file": "sources/00_institutions/Sharpa.png"
        },
        {
          "name": "THU",
          "file": "sources/00_institutions/THU.png"
        },
        {
          "name": "SJTU",
          "file": "sources/00_institutions/SJTU.png"
        },
        {
          "name": "Sharpa",
          "file": "sources/00_institutions/Sharpa.png"
        }
      ],
      "direction": "left",
      "duration": 16
    }
  ],
  "keeperContacts": [
    {
      "name": "Chengbo Yuan",
      "email": "ycb24@mails.tsinghua.edu.cn",
      "homepage": "https://michaelyuancb.github.io/"
    },
    {
      "name": "Mingjie Zhou",
      "email": "22301050033@m.fudan.edu.cn",
      "homepage": "https://harijay900.github.io/Mingjie-Zhou/"
    }
  ],
  "contribute": {
    "paper": {
      "label": "FTP-1 paper",
      "url": "https://ftp1-policy.github.io/paper.pdf"
    },
    "tutorial": {
      "label": "FTP-1 data processing tutorial",
      "url": "https://github.com/michaelyuancb/ftp1-policy/blob/main/data_processing/README.md"
    },
    "exampleArchive": {
      "label": "contribution_example.zip",
      "url": "contribution_example.zip"
    },
    "uploadExampleUrl": "https://huggingface.co/datasets/MJJJJ1064/FTP-1-Dataset",
    "uploadPlatforms": [
      {
        "label": "Hugging Face",
        "url": "https://huggingface.co/"
      },
      {
        "label": "ModelScope",
        "url": "https://www.modelscope.cn/"
      }
    ],
    "submissionItems": [
      {
        "name": "metadata.json",
        "description": "defines the dataset metadata, sensor inventory, and the key fields needed to interpret the uploaded data correctly"
      },
      {
        "name": "video.mp4",
        "description": "is a short preview video used to display the dataset on the current OXT page"
      },
      {
        "name": "{sensorName}.png",
        "description": "is one representative image for each sensor used in the dataset, named with the sensor identifier"
      }
    ],
    "contacts": [
      {
        "name": "Chengbo Yuan",
        "email": "ycb24@mails.tsinghua.edu.cn",
        "homepage": "https://michaelyuancb.github.io/"
      },
      {
        "name": "Mingjie Zhou",
        "email": "22301050033@m.fudan.edu.cn",
        "homepage": "https://harijay900.github.io/Mingjie-Zhou/"
      }
    ]
  }
};
