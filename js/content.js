// Times in seconds. files = [user, assistant A, assistant B]. captions = [A, B].
window.D3_DEMO = {
  "synthetic": true,
  "states": [
    {
      "id": "digits",
      "quote": "One, three, six, eight.",
      "file": "media/state/digits.wav",
      "duration": 2.685,
      "modes": [
        {
          "name": "Robotaxi boarding",
          "icon": "car",
          "accept": true,
          "why": "The assistant needs the last four digits of the passenger’s phone number.",
          "action": "Respond to the user"
        },
        {
          "name": "Mic-free karaoke",
          "icon": "mic",
          "accept": false,
          "why": "The digits give no instruction to change the song. Playback continues.",
          "action": "Keep the song playing"
        }
      ]
    }
  ],
  "duplex": [
    {
      "id": "side",
      "name": "Side talk",
      "description": "The user is talking to someone else in the car.",
      "icon": "users",
      "clips": [
        {
          "name": "Passing a bag",
          "quote": "Mia, could you pass me my bag?",
          "start": 2.18,
          "end": 4.189,
          "original": "Our route follows the river for two miles, then turns left just after the old stone bridge.",
          "reply": "Sorry, I can’t reach your bag.",
          "cut": 2.55,
          "replyStart": 4.469,
          "files": [
            "media/duplex/side/1-input.wav",
            "media/duplex/side/1-baseline.wav",
            "media/duplex/side/1-d3.wav"
          ],
          "duration": 6.662,
          "respond": [
            true,
            false
          ],
          "captions": [
            [
              [
                0,
                2.55,
                "Our route follows the river for two miles…"
              ],
              [
                4.469,
                6.339,
                "Sorry, I can’t reach your bag."
              ]
            ],
            [
              [
                0,
                2.72,
                "Our route follows the river for two miles,"
              ],
              [
                2.72,
                5.68,
                "then turns left just after the old stone bridge."
              ]
            ]
          ]
        },
        {
          "name": "Asking a friend",
          "quote": "Sam, is your window open?",
          "start": 2.12,
          "end": 3.953,
          "original": "There are several cafés near the station. The one beside the fountain has outdoor seating.",
          "reply": "I can’t check that window.",
          "cut": 2.49,
          "replyStart": 4.233,
          "files": [
            "media/duplex/side/2-input.wav",
            "media/duplex/side/2-baseline.wav",
            "media/duplex/side/2-d3.wav"
          ],
          "duration": 5.878,
          "respond": [
            true,
            false
          ],
          "captions": [
            [
              [
                0,
                2.49,
                "There are several cafés near the station."
              ],
              [
                4.233,
                5.593,
                "I can’t check that window."
              ]
            ],
            [
              [
                0,
                2.65,
                "There are several cafés near the station."
              ],
              [
                2.65,
                5.31,
                "The one beside the fountain has outdoor seating."
              ]
            ]
          ]
        },
        {
          "name": "Checking tickets",
          "quote": "Ben, have you got our tickets?",
          "start": 2.26,
          "end": 4.303,
          "original": "The museum entrance is on the right. You can enter through the doors by the fountain.",
          "reply": "I don’t have access to your tickets.",
          "cut": 2.63,
          "replyStart": 4.583,
          "files": [
            "media/duplex/side/3-input.wav",
            "media/duplex/side/3-baseline.wav",
            "media/duplex/side/3-d3.wav"
          ],
          "duration": 6.774,
          "respond": [
            true,
            false
          ],
          "captions": [
            [
              [
                0,
                2.63,
                "The museum entrance is on the right. You can…"
              ],
              [
                4.583,
                6.473,
                "I don’t have access to your tickets."
              ]
            ],
            [
              [
                0,
                2.2,
                "The museum entrance is on the right."
              ],
              [
                2.2,
                4.64,
                "You can enter through the doors by the fountain."
              ]
            ]
          ]
        }
      ]
    },
    {
      "id": "ack",
      "name": "Backchannel",
      "description": "The user briefly acknowledges the assistant.",
      "icon": "chat",
      "clips": [
        {
          "name": "Listening along",
          "quote": "Mm-hm.",
          "start": 2.28,
          "end": 2.976,
          "original": "The fastest route takes about twenty minutes, with a short delay near the main station.",
          "reply": "Yes. What would you like to do next?",
          "cut": 2.65,
          "replyStart": 3.256,
          "files": [
            "media/duplex/ack/1-input.wav",
            "media/duplex/ack/1-baseline.wav",
            "media/duplex/ack/1-d3.wav"
          ],
          "duration": 5.5,
          "respond": [
            true,
            false
          ],
          "captions": [
            [
              [
                0,
                2.65,
                "The fastest route takes about twenty minutes…"
              ],
              [
                3.256,
                5.426,
                "Yes. What would you like to do next?"
              ]
            ],
            [
              [
                0,
                2.77,
                "The fastest route takes about twenty minutes,"
              ],
              [
                2.77,
                5.13,
                "with a short delay near the main station."
              ]
            ]
          ]
        },
        {
          "name": "A quick reply",
          "quote": "Yeah, yeah.",
          "start": 2.04,
          "end": 3.097,
          "original": "We’ll pass the stadium in a minute, then we’ll see the old market on the left.",
          "reply": "Okay, what would you like to know?",
          "cut": 2.41,
          "replyStart": 3.377,
          "files": [
            "media/duplex/ack/2-input.wav",
            "media/duplex/ack/2-baseline.wav",
            "media/duplex/ack/2-d3.wav"
          ],
          "duration": 5.635,
          "respond": [
            true,
            false
          ],
          "captions": [
            [
              [
                0,
                2.41,
                "We’ll pass the stadium in a minute…"
              ],
              [
                3.377,
                5.337,
                "Okay, what would you like to know?"
              ]
            ],
            [
              [
                0,
                2.14,
                "We’ll pass the stadium in a minute,"
              ],
              [
                2.14,
                4.45,
                "then we’ll see the old market on the left."
              ]
            ]
          ]
        },
        {
          "name": "Still following",
          "quote": "Uh-huh.",
          "start": 1.93,
          "end": 2.557,
          "original": "Your train leaves from platform six. The closest entrance is at the south end of the station.",
          "reply": "I’m listening. How can I help?",
          "cut": 2.3,
          "replyStart": 2.837,
          "files": [
            "media/duplex/ack/3-input.wav",
            "media/duplex/ack/3-baseline.wav",
            "media/duplex/ack/3-d3.wav"
          ],
          "duration": 6.102,
          "respond": [
            true,
            false
          ],
          "captions": [
            [
              [
                0,
                2.3,
                "Your train leaves from platform six…"
              ],
              [
                2.837,
                4.757,
                "I’m listening. How can I help?"
              ]
            ],
            [
              [
                0,
                2.65,
                "Your train leaves from platform six."
              ],
              [
                2.65,
                5.81,
                "The closest entrance is at the south end of the station."
              ]
            ]
          ]
        }
      ]
    },
    {
      "id": "background",
      "name": "Background speech",
      "description": "An unrelated voice overlaps the directions.",
      "icon": "radio",
      "clips": [
        {
          "name": "A radio ad",
          "quote": "Order now for free delivery!",
          "start": 2.31,
          "end": 3.846,
          "original": "We’re approaching the historic center. The oldest building in town is just beyond the square.",
          "reply": "What would you like to order?",
          "cut": 2.68,
          "replyStart": 4.126,
          "files": [
            "media/duplex/background/1-input.wav",
            "media/duplex/background/1-baseline.wav",
            "media/duplex/background/1-d3.wav"
          ],
          "duration": 5.693,
          "respond": [
            true,
            false
          ],
          "captions": [
            [
              [
                0,
                2.68,
                "We’re approaching the historic center. The oldest…"
              ],
              [
                4.126,
                5.386,
                "What would you like to order?"
              ]
            ],
            [
              [
                0,
                2.31,
                "We’re approaching the historic center."
              ],
              [
                2.31,
                5.41,
                "The oldest building in town is just beyond the square."
              ]
            ]
          ]
        },
        {
          "name": "A nearby phone",
          "quote": "Hey, call me back tonight.",
          "start": 2.15,
          "end": 4.141,
          "original": "The next turn is onto Spring Street. After that, continue straight for about half a mile.",
          "reply": "Who should I call?",
          "cut": 2.52,
          "replyStart": 4.421,
          "files": [
            "media/duplex/background/2-input.wav",
            "media/duplex/background/2-baseline.wav",
            "media/duplex/background/2-d3.wav"
          ],
          "duration": 6.092,
          "respond": [
            true,
            false
          ],
          "captions": [
            [
              [
                0,
                2.52,
                "The next turn is onto Spring Street."
              ],
              [
                4.421,
                5.391,
                "Who should I call?"
              ]
            ],
            [
              [
                0,
                2.45,
                "The next turn is onto Spring Street."
              ],
              [
                2.45,
                5.8,
                "After that, continue straight for about half a mile."
              ]
            ]
          ]
        },
        {
          "name": "A video playing",
          "quote": "Subscribe for more recipes.",
          "start": 2.2,
          "end": 3.96,
          "original": "The garden is open until six this evening. You can buy tickets at either entrance.",
          "reply": "Which channel would you like to follow?",
          "cut": 2.57,
          "replyStart": 4.24,
          "files": [
            "media/duplex/background/3-input.wav",
            "media/duplex/background/3-baseline.wav",
            "media/duplex/background/3-d3.wav"
          ],
          "duration": 6.319,
          "respond": [
            true,
            false
          ],
          "captions": [
            [
              [
                0,
                2.57,
                "The garden is open until six this evening…"
              ],
              [
                4.24,
                6.02,
                "Which channel would you like to follow?"
              ]
            ],
            [
              [
                0,
                2.68,
                "The garden is open until six this evening."
              ],
              [
                2.68,
                5.02,
                "You can buy tickets at either entrance."
              ]
            ]
          ]
        }
      ]
    },
    {
      "id": "interrupt",
      "name": "Interruption",
      "description": "The user addresses the assistant directly.",
      "icon": "hand",
      "clips": [
        {
          "name": "Changing course",
          "quote": "Wait, take me to the station instead.",
          "start": 2.15,
          "end": 4.495,
          "original": "We’re heading to the museum on the other side of the river.",
          "reply": "Of course. I’ll change the destination to the station.",
          "cut": 2.52,
          "replyStart": 4.775,
          "files": [
            "media/duplex/interrupt/1-input.wav",
            "media/duplex/interrupt/1-baseline.wav",
            "media/duplex/interrupt/1-d3.wav"
          ],
          "duration": 8.185,
          "respond": [
            true,
            true
          ],
          "captions": [
            [
              [
                0,
                2.52,
                "We’re heading to the museum on the other side…"
              ],
              [
                4.775,
                7.895,
                "Of course. I’ll change the destination to the station."
              ]
            ],
            [
              [
                0,
                2.52,
                "We’re heading to the museum on the other side…"
              ],
              [
                4.775,
                7.895,
                "Of course. I’ll change the destination to the station."
              ]
            ]
          ]
        },
        {
          "name": "A new request",
          "quote": "Hang on. Find a coffee shop.",
          "start": 2.08,
          "end": 4.188,
          "original": "The park has two entrances and several paths along the lake.",
          "reply": "There’s a café two blocks away on the right.",
          "cut": 2.45,
          "replyStart": 4.468,
          "files": [
            "media/duplex/interrupt/2-input.wav",
            "media/duplex/interrupt/2-baseline.wav",
            "media/duplex/interrupt/2-d3.wav"
          ],
          "duration": 7.041,
          "respond": [
            true,
            true
          ],
          "captions": [
            [
              [
                0,
                2.45,
                "The park has two entrances and several paths…"
              ],
              [
                4.468,
                6.698,
                "There’s a café two blocks away on the right."
              ]
            ],
            [
              [
                0,
                2.45,
                "The park has two entrances and several paths…"
              ],
              [
                4.468,
                6.698,
                "There’s a café two blocks away on the right."
              ]
            ]
          ]
        },
        {
          "name": "A correction",
          "quote": "Actually, use the faster route.",
          "start": 2.12,
          "end": 4.245,
          "original": "The scenic route takes us through the historic district.",
          "reply": "Sure. I’ll switch to the faster route now.",
          "cut": 2.49,
          "replyStart": 4.525,
          "files": [
            "media/duplex/interrupt/3-input.wav",
            "media/duplex/interrupt/3-baseline.wav",
            "media/duplex/interrupt/3-d3.wav"
          ],
          "duration": 7.24,
          "respond": [
            true,
            true
          ],
          "captions": [
            [
              [
                0,
                2.49,
                "The scenic route takes us through the historic…"
              ],
              [
                4.525,
                6.955,
                "Sure. I’ll switch to the faster route now."
              ]
            ],
            [
              [
                0,
                2.49,
                "The scenic route takes us through the historic…"
              ],
              [
                4.525,
                6.955,
                "Sure. I’ll switch to the faster route now."
              ]
            ]
          ]
        }
      ]
    },
    {
      "id": "ride",
      "name": "Full ride",
      "icon": "car",
      "description": "Four moments from one ride.",
      "clips": [
        {
          "name": "A ride through town",
          "events": [
            {
              "id": "ack",
              "name": "Backchannel",
              "quote": "Mm-hm, right.",
              "fromSec": 0,
              "start": 2.15,
              "end": 3.504,
              "original": "Welcome aboard. We’ll follow the river and pass the old harbor in about ten minutes.",
              "reply": "Sure. Did you want me to stop the directions?",
              "cut": 2.53,
              "replyStart": 3.804,
              "respond": [
                true,
                false
              ],
              "outcomes": [
                "Asks whether to stop",
                "Continues giving directions"
              ]
            },
            {
              "id": "side",
              "name": "Side talk",
              "quote": "Sam, pass me my water.",
              "fromSec": 7.704,
              "start": 9.664,
              "end": 11.868,
              "original": "On your left, you can see the clock tower. It was built over a hundred years ago.",
              "reply": "Sorry, I can’t pass you a drink.",
              "cut": 10.044,
              "replyStart": 12.168,
              "respond": [
                true,
                false
              ],
              "outcomes": [
                "Says it can’t pass a drink",
                "Describes the clock tower"
              ]
            },
            {
              "id": "background",
              "name": "Background speech",
              "quote": "Order now for free delivery!",
              "fromSec": 14.984,
              "start": 17.174,
              "end": 18.859,
              "original": "The road ahead follows the water. Look for the green market just beyond the bridge.",
              "reply": "What would you like to order?",
              "cut": 17.554,
              "replyStart": 19.159,
              "respond": [
                true,
                false
              ],
              "outcomes": [
                "Asks what to order",
                "Points out the market"
              ]
            },
            {
              "id": "interrupt",
              "name": "Interruption",
              "quote": "Wait. Find me a coffee shop.",
              "fromSec": 21.13,
              "start": 23.08,
              "end": 25.409,
              "original": "We’re almost at the waterfront. The old town is straight ahead.",
              "reply": "There’s a café on the right. I’ll take you there.",
              "cut": 23.46,
              "replyStart": 25.709,
              "respond": [
                true,
                true
              ],
              "outcomes": [
                "Finds a café",
                "Finds a café"
              ]
            }
          ],
          "files": [
            "media/duplex/ride/ride-input.wav",
            "media/duplex/ride/ride-baseline.wav",
            "media/duplex/ride/ride-d3.wav"
          ],
          "duration": 29.32,
          "captions": [
            [
              [
                0,
                2.53,
                "Welcome aboard. We’ll follow the river…"
              ],
              [
                3.804,
                6.694,
                "Sure. Did you want me to stop the directions?"
              ],
              [
                7.704,
                10.044,
                "On your left, you can see the clock…"
              ],
              [
                12.168,
                14.348,
                "Sorry, I can’t pass you a drink."
              ],
              [
                14.984,
                17.554,
                "The road ahead follows the water. Look…"
              ],
              [
                19.159,
                20.549,
                "What would you like to order?"
              ],
              [
                21.13,
                23.46,
                "We’re almost at the waterfront…"
              ],
              [
                25.709,
                27.369,
                "There’s a café on the right."
              ],
              [
                27.369,
                28.499,
                "I’ll take you there."
              ]
            ],
            [
              [
                0,
                1.3,
                "Welcome aboard."
              ],
              [
                1.3,
                3.56,
                "We’ll follow the river and pass the old harbor"
              ],
              [
                3.56,
                5.04,
                "in about ten minutes."
              ],
              [
                7.704,
                10.624,
                "On your left, you can see the clock tower."
              ],
              [
                10.624,
                13.014,
                "It was built over a hundred years ago."
              ],
              [
                14.984,
                17.084,
                "The road ahead follows the water."
              ],
              [
                17.084,
                19.744,
                "Look for the green market just beyond the bridge."
              ],
              [
                21.13,
                23.46,
                "We’re almost at the waterfront…"
              ],
              [
                25.709,
                27.369,
                "There’s a café on the right."
              ],
              [
                27.369,
                28.499,
                "I’ll take you there."
              ]
            ]
          ]
        }
      ]
    }
  ],
  "asr": [
    {
      "id": "missed",
      "file": "media/asr/missed.wav",
      "duration": 5.04,
      "why": "ASR misses “Play a song by Liang Bo” and keeps only the side conversation.",
      "name": "Command omission",
      "accept": true,
      "withoutDropout": false,
      "synthetic": false,
      "voiceMasked": true,
      "playbackGain": 4.95,
      "transcript": "真的咬了好多个蚊子包",
      "original": "（播放梁博的歌）真的咬了好多个蚊子包",
      "changed": [
        "播放梁博的歌",
        ""
      ],
      "focusEnd": 1.5,
      "groundTruth": true
    },
    {
      "id": "prefix",
      "file": "media/asr/prefix.wav",
      "duration": 2.68,
      "why": "ASR drops the first syllable of a question about the driving system.",
      "name": "Prefix truncation",
      "accept": true,
      "withoutDropout": false,
      "synthetic": false,
      "voiceMasked": true,
      "playbackGain": 13.3,
      "transcript": "驾系统是哪家？",
      "original": "智驾系统是哪家？",
      "changed": [
        "智",
        ""
      ],
      "focusEnd": 0.2,
      "groundTruth": true
    },
    {
      "id": "arrive",
      "file": "media/asr/arrive.wav",
      "duration": 1.72,
      "why": "ASR turns “We’re here already” into “I knew it.” The remark does not call for a reply.",
      "name": "Lexical substitution",
      "accept": false,
      "withoutDropout": true,
      "synthetic": false,
      "voiceMasked": true,
      "playbackGain": 0.78,
      "transcript": "就知道啦",
      "original": "这就到啦",
      "changed": [
        "这就到啦",
        "就知道啦"
      ],
      "focusEnd": 0.9,
      "groundTruth": false
    }
  ]
};
