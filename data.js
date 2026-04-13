var APP_DATA = {
  "scenes": [
    {
      "id": "0-living-1",
      "name": "living 1",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.3365071038314758
      },
      "linkHotspots": [
        {
          "yaw": -0.26662824330306734,
          "pitch": 0.34923218875226425,
          "rotation": 2.356194490192345,
          "target": "1-living-2"
        },
        {
          "yaw": 0.5466017030856136,
          "pitch": 0.3222395391961861,
          "rotation": 1.5707963267948966,
          "target": "3-dining-1"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-living-2",
      "name": "living 2",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.3365071038314758
      },
      "linkHotspots": [
        {
          "yaw": -0.7627882087475211,
          "pitch": 0.30827649301156335,
          "rotation": 1.5707963267948966,
          "target": "3-dining-1"
        },
        {
          "yaw": 0.26397607197814565,
          "pitch": 0.34486171501283636,
          "rotation": 3.9269908169872414,
          "target": "0-living-1"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-wash-area",
      "name": "wash area",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.3365071038314758
      },
      "linkHotspots": [
        {
          "yaw": -1.5504230427851233,
          "pitch": 0.3662073478912191,
          "rotation": 4.71238898038469,
          "target": "1-living-2"
        },
        {
          "yaw": 3.014089266327046,
          "pitch": 0.2887944975566761,
          "rotation": 1.5707963267948966,
          "target": "4-dining-2"
        },
        {
          "yaw": -2.7940913469163995,
          "pitch": 0.8777743549218417,
          "rotation": 5.497787143782138,
          "target": "3-dining-1"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "3-dining-1",
      "name": "dining 1",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.3365071038314758
      },
      "linkHotspots": [
        {
          "yaw": -0.9172146964930743,
          "pitch": 0.32553730864431074,
          "rotation": 2.356194490192345,
          "target": "4-dining-2"
        },
        {
          "yaw": 2.319338770743001,
          "pitch": 0.6283046439477893,
          "rotation": 0,
          "target": "2-wash-area"
        },
        {
          "yaw": 0.9268692836630343,
          "pitch": 0.3212695650861299,
          "rotation": 4.71238898038469,
          "target": "1-living-2"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "4-dining-2",
      "name": "dining 2",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.3365071038314758
      },
      "linkHotspots": [
        {
          "yaw": 0.3175273069375102,
          "pitch": 0.16308458398629,
          "rotation": 3.9269908169872414,
          "target": "3-dining-1"
        },
        {
          "yaw": 0.639582979039151,
          "pitch": 0.2003842120778785,
          "rotation": 0,
          "target": "2-wash-area"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "valeed hall interior",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": false,
    "fullscreenButton": false,
    "viewControlButtons": false
  }
};
