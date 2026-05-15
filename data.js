var APP_DATA = {
  "scenes": [
    {
      "id": "0-zona-rotura",
      "name": "ZONA ROTURA",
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
        "yaw": 0.19215107600363446,
        "pitch": 0.4965710624048363,
        "fov": 1.3926760049349705
      },
      "linkHotspots": [
        {
          "yaw": 0.17237186067277754,
          "pitch": 0.024368710645671143,
          "rotation": 0,
          "target": "1-excavacin-1"
        },
        {
          "yaw": 0.15698676932704103,
          "pitch": -0.29326393433227693,
          "rotation": 0,
          "target": "2-excavacin-2"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-excavacin-1",
      "name": "EXCAVACIÓN 1",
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
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.021516191259426165,
          "pitch": -0.23577573868594648,
          "rotation": 0,
          "target": "2-excavacin-2"
        },
        {
          "yaw": 2.6480170203203652,
          "pitch": 0.14916313428669525,
          "rotation": 0,
          "target": "0-zona-rotura"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-excavacin-2",
      "name": "EXCAVACIÓN 2",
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
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -2.3218799835207236,
          "pitch": 1.3574429597144988,
          "rotation": 0,
          "target": "1-excavacin-1"
        },
        {
          "yaw": 0.03990086780287072,
          "pitch": 0.4400047752373659,
          "rotation": 0,
          "target": "0-zona-rotura"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "Project Title",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": false,
    "fullscreenButton": false,
    "viewControlButtons": false
  }
};
