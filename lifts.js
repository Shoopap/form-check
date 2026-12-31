const ARM = ['sh', 'el', 'wr'], LEG = ['hip', 'knee', 'ank'], TRUNK = ['sh', 'hip', 'knee'], FRONT = ['front', 'back'];
export const PROOF = { clips: 'pushup pullup squat situp yraise dip row rdl deadlift thrust legraise twist plank curl pushdown lateral press bench pulldown fly legext', model: 'front straight facepull revfly shrug legcurl stepup kickback calf abduct adduct bend kick power updown' };
export const T = {
  curl: { views: ['side'], sig: 'elbow', low: 1, need: ARM, track: 'wr', ref: 'el', phases: ['bottom', 'curl', 'squeeze', 'lower'], muscle: 'biceps', label: 'Curl',
    hi: ['Full stretch at the bottom', 150, 135], lo: ['Full curl at the top', 65, 80], checks: { swing: [10, 16], drift: [30, 45] }, cue: 'Elbow still, full stretch, two seconds down.' },       
  pushdown: { views: ['side'], sig: 'elbow', low: -1, need: ARM, track: 'wr', ref: 'el', phases: ['bent', 'push', 'lockout', 'return'], muscle: 'triceps', label: 'Triceps pushdown',
    hi: ['Full lockout', 155, 140], lo: ['Full bend', 90, 105], checks: { swing: [9, 15], drift: [20, 32] }, cue: 'Elbows pinned to your sides, full lockout.' },                              
  triceps: { views: ['side'], sig: 'elbow', low: -1, need: ARM, track: 'wr', ref: 'el', phases: ['bent', 'extend', 'lockout', 'stretch'], muscle: 'triceps', label: 'Overhead triceps extension',
    hi: ['Full lockout', 150, 135], lo: ['Full stretch overhead', 80, 95], checks: { swing: [9, 15], drift: [20, 32] }, cue: 'Elbows still, full stretch overhead, two seconds down.' },
  skull: { views: ['side'], sig: 'elbow', low: -1, need: ARM, lowerFirst: true, track: 'wr', ref: 'el', phases: ['top', 'lower', 'stretch', 'extend'], muscle: 'triceps', label: 'Lying triceps extension',
    hi: ['Full lockout', 150, 135], lo: ['Deep bend', 85, 100], checks: { drift: [20, 32] }, cue: 'Upper arms angled back and still. Two seconds down.' },
  kickback: { views: ['side'], sig: 'elbow', low: -1, need: ARM, track: 'wr', ref: 'el', phases: ['bent', 'extend', 'lockout', 'return'], muscle: 'triceps', label: 'Triceps kickback',
    hi: ['Full lockout', 155, 140], checks: { drift: [15, 25] }, cue: 'Upper arm beside the body and still. Full lockout.' },
  lateral: { views: FRONT, sig: 'abduct', low: -1, need: ['sh', 'el'], track: 'wr', ref: 'sh', phases: ['bottom', 'raise', 'top', 'lower'], muscle: 'side delts', label: 'Side raise',
    hi: ['Arm to shoulder height', 78, 65], lo: ['All the way down', 25, 40], checks: { ceiling: [105, 118], swing: [6, 12], even: [14, 22] }, cue: 'Lead with the elbow, stop at shoulder height, slow down.' }, // [clips]
  front: { views: ['side'], sig: 'reach', low: -1, need: ['hip', 'sh', 'wr'], track: 'wr', ref: 'sh', phases: ['bottom', 'raise', 'top', 'lower'], muscle: 'front delts', label: 'Front raise',
    hi: ['Arm to shoulder height', 78, 65], checks: { swing: [8, 14], soft: [140, 125] }, cue: 'Almost straight arm, stop at shoulder height, slow down.' },
  upright: { views: FRONT, sig: 'abduct', low: -1, need: ['sh', 'el'], track: 'wr', ref: 'sh', phases: ['bottom', 'pull', 'top', 'lower'], muscle: 'side delts', label: 'Upright row',
    hi: ['Elbows to shoulder height', 72, 58], checks: { swing: [8, 14] }, cue: 'Wide grip, lead with the elbows, not above shoulder height.' },
  press: { views: ['side', 'front', 'back'], sig: 'elbow', low: -1, need: ARM, track: 'wr', ref: 'sh', phases: ['bottom', 'press', 'top', 'lower'], muscle: 'front delts', label: 'Overhead press',
    hi: ['Arms long at the top', 145, 130], lo: ['Deep at the bottom', 90, 105], checks: { swing: [8, 15] }, cue: 'Two seconds down, no hard lockout.' },                              
  rotate: { views: ['front', 'back'], sig: 'turn', low: -1, min: 35, need: ['sh', 'el', 'wr'], one: true, track: 'wr', ref: 'el', phases: ['in', 'turn', 'end', 'return'], muscle: 'rotator cuff', label: 'Arm rotation',
    checks: {}, cue: 'Elbow against your side. Slow, light, far from failure. Stop on pain.' },
  bench: { views: ['side'], sig: 'elbow', low: -1, need: ARM, lowerFirst: true, track: 'wr', ref: 'sh', phases: ['top', 'lower', 'stretch', 'press'], muscle: 'chest', label: 'Lying press',
    hi: ['Arms long at the top', 140, 125], lo: ['Deep stretch at the bottom', 90, 105], checks: { hips: [7, 12] }, cue: 'Shoulder blades pinned, elbows about 45 degrees, two seconds down.' },                       
  chestpress: { views: ['side'], sig: 'elbow', low: -1, need: ARM, track: 'wr', ref: 'sh', phases: ['bottom', 'press', 'top', 'lower'], muscle: 'chest', label: 'Machine or cable press',
    hi: ['Arms long at the top', 140, 125], lo: ['Deep stretch at the bottom', 90, 105], checks: { hips: [7, 12] }, cue: 'Full stretch, press, no shrug, two seconds back.' },
  fly: { views: ['front'], sig: 'spread', low: 1, min: 20, need: ['sh', 'el'], track: 'wr', ref: 'sh', phases: ['stretch', 'close', 'squeeze', 'open'], muscle: 'chest', label: 'Chest fly', checks: {}, cue: 'Small elbow bend, full stretch, hard squeeze.' },
  revfly: { views: ['back', 'front'], sig: 'spread', low: -1, min: 20, need: ['sh', 'el'], track: 'wr', ref: 'sh', phases: ['front', 'open', 'squeeze', 'return'], muscle: 'rear delts', label: 'Rear-delt fly', checks: {}, cue: 'Lead with the elbows, traps stay out, slow return.' },
  pushup: { views: ['side'], sig: 'elbow', low: -1, need: ARM, lowerFirst: true, track: 'sh', ref: 'wr', phases: ['top', 'lower', 'bottom', 'push'], muscle: 'chest', label: 'Push-up',
    hi: ['Arms long at the top', 150, 135], lo: ['Low enough at the bottom', 90, 105], checks: { line: [160, 150] }, cue: 'One straight line from shoulder to ankle.' },                          
  dip: { views: ['side'], sig: 'elbow', low: -1, need: ARM, lowerFirst: true, track: 'sh', ref: 'wr', phases: ['top', 'lower', 'stretch', 'push'], muscle: 'chest', label: 'Dip',
    hi: ['Arms long at the top', 150, 135], lo: ['Deep enough at the bottom', 95, 110], checks: {}, cue: 'Two seconds down, only as deep as the shoulders allow, no swing.' },
  row: { views: ['side'], sig: 'elbow', low: 1, need: ARM, track: 'wr', ref: 'hip', phases: ['stretch', 'pull', 'squeeze', 'lower'], muscle: 'back', label: 'Row',
    hi: ['Full stretch at the front', 145, 130], lo: ['Elbow bent at the end', 100, 115], checks: { swing: [10, 18] }, cue: 'Full stretch forward, elbows back to your hips, slow return.' },
  facepull: { views: ['side'], sig: 'elbow', low: 1, need: ARM, track: 'wr', ref: 'sh', phases: ['stretch', 'pull', 'squeeze', 'return'], muscle: 'rear delts', label: 'Face pull',
    hi: ['Full stretch at the front', 145, 130], lo: ['Hands all the way back', 95, 110], checks: { swing: [8, 14] }, cue: 'Pull to the face, elbows high, slow return.' },
  pulldown: { views: ['side', 'back', 'front'], sig: 'elbow', low: 1, need: ARM, track: 'wr', ref: 'sh', phases: ['stretch', 'pull', 'hold', 'return'], muscle: 'back', label: 'Pulldown',
    hi: ['Full stretch at the top', 150, 135], lo: ['Elbow bent at the bottom', 85, 100], checks: { swing: [20, 30] }, cue: 'Full stretch at the top, drive the elbows down.' },                    
  pullup: { views: ['back', 'side', 'front'], sig: 'elbow', low: 1, need: ARM, track: 'sh', ref: 'wr', phases: ['hang', 'pull', 'top', 'lower'], muscle: 'back', label: 'Pull-up',
    hi: ['Dead hang at the bottom', 150, 135], lo: ['Pulled all the way up', 75, 95], checks: { kip: [25, 40] }, cue: 'Dead hang, shoulders down, then pull. No swing.' },                                
  straight: { views: ['side'], sig: 'reach', low: 1, need: ['hip', 'sh', 'wr'], track: 'wr', ref: 'sh', phases: ['stretch', 'sweep', 'squeeze', 'return'], muscle: 'back', label: 'Straight-arm pulldown',
    hi: ['Full stretch overhead', 130, 110], lo: ['Hands to the thighs', 35, 50], checks: { swing: [12, 20], soft: [140, 125] }, cue: 'Soft elbows that do not bend. Sweep down to the thighs.' },
  pullover: { views: ['side'], sig: 'reach', low: 1, need: ['hip', 'sh', 'wr'], lowerFirst: true, track: 'wr', ref: 'sh', phases: ['top', 'lower', 'stretch', 'pull'], muscle: 'back', label: 'Pullover',
    hi: ['Full stretch behind the head', 145, 125], checks: { hips: [8, 14] }, cue: 'Small elbow bend, hips down, full stretch, two seconds back.' },
  yraise: { views: ['side'], sig: 'reach', low: -1, need: ['hip', 'sh', 'wr'], track: 'wr', ref: 'sh', phases: ['hang', 'raise', 'top', 'lower'], muscle: 'mid and lower traps', label: 'Y raise',
    hi: ['Arms in line with the body', 145, 125], checks: { swing: [6, 12], soft: [140, 125] }, cue: 'Thumbs up, shoulder blades down and back. Light.' },
  shrug: { views: ['front', 'back', 'side'], sig: 'shrug', low: -1, min: 2.5, need: ['sh', 'hip'], track: 'sh', ref: 'hip', phases: ['stretch', 'lift', 'top', 'lower'], muscle: 'upper traps', label: 'Shrug',
    checks: {}, cue: 'Arms straight, lift to the ears, hold one second, full stretch down.' },
  scap: { views: ['side', 'back', 'front'], sig: 'gap', low: 1, min: 3, need: ['ear', 'wr'], track: 'wr', ref: 'sh', phases: ['stretch', 'pull', 'squeeze', 'return'], muscle: 'mid and lower traps', label: 'Shoulder-blade movement',
    checks: { soft: [150, 135] }, cue: 'Arms straight. Only the shoulder blades move.' },
  legext: { views: ['side'], sig: 'knee', low: -1, need: LEG, track: 'ank', ref: 'knee', phases: ['bent', 'extend', 'squeeze', 'lower'], muscle: 'quads', label: 'Leg extension',
    hi: ['Knees straight at the top', 155, 140], lo: ['Full bend', 100, 112], checks: { hips: [7, 12] }, cue: 'Squeeze at the top, two seconds down.' },                                  
  legcurl: { views: ['side'], sig: 'knee', low: 1, need: LEG, track: 'ank', ref: 'knee', phases: ['long', 'curl', 'squeeze', 'return'], muscle: 'hamstrings', label: 'Leg curl',
    hi: ['Full stretch', 150, 135], lo: ['Full bend', 95, 110], checks: { hips: [7, 12] }, cue: 'Full range, hips still, two seconds back to the stretch.' },
  nordic: { views: ['side'], sig: 'knee', low: 1, need: LEG, lowerFirst: true, track: 'sh', ref: 'knee', phases: ['tall', 'lower', 'bottom', 'return'], muscle: 'hamstrings', label: 'Nordic curl',
    checks: {}, cue: 'Hips straight, lower as slowly as you can, push back up with the hands.' },
  squat: { views: ['side'], sig: 'knee', low: -1, need: LEG, lowerFirst: true, track: 'hip', ref: 'knee', phases: ['top', 'lower', 'bottom', 'stand'], muscle: 'quads', label: 'Squat',
    hi: ['Stand up', 155, 145], lo: ['Full depth', 85, 105], checks: {}, cue: 'Full depth, two seconds down, heels stay down.' },                                                                  
  legpress: { views: ['side'], sig: 'knee', low: -1, need: LEG, lowerFirst: true, track: 'ank', ref: 'hip', phases: ['top', 'lower', 'bottom', 'press'], muscle: 'quads', label: 'Leg press',
    hi: ['Legs long at the top', 145, 130], lo: ['Deep at the bottom', 90, 105], checks: { hips: [7, 12] }, cue: 'Deep, hips stay on the pad, do not lock the knees hard.' },
  lunge: { views: ['side'], sig: 'knee', low: -1, need: LEG, lowerFirst: true, one: true, anyLeg: true, track: 'hip', ref: 'ank', phases: ['top', 'lower', 'bottom', 'stand'], muscle: 'quads', label: 'Lunge or split squat',
    hi: ['Stand up', 150, 135], lo: ['Knee bends to 90 degrees', 100, 115], checks: {}, cue: 'Front foot flat, drop straight down, two seconds down.' },
  stepup: { views: ['side'], sig: 'knee', low: -1, need: LEG, one: true, anyLeg: true, track: 'hip', ref: 'ank', phases: ['bottom', 'step', 'top', 'lower'], muscle: 'quads', label: 'Step-up',
    hi: ['Stand up at the top', 155, 140], checks: {}, cue: 'Push with the top leg only, slow on the way down.' },
  rdl: { views: ['side'], sig: 'hip', low: -1, need: TRUNK, lowerFirst: true, track: 'wr', ref: 'knee', phases: ['top', 'hinge', 'stretch', 'stand'], muscle: 'hamstrings', label: 'Hip hinge',
    hi: ['Hips through at the top', 160, 150], lo: ['Deep hamstring stretch', 105, 120], checks: { knees: [125, 110] }, cue: 'Push the hips back, soft knees, back stays flat.' },
  deadlift: { views: ['side'], sig: 'hip', low: -1, need: TRUNK, fast: true, track: 'wr', ref: 'knee', phases: ['floor', 'lift', 'lockout', 'lower'], muscle: 'hamstrings', label: 'Deadlift',
    hi: ['Stand tall at the top', 160, 150], checks: {}, cue: 'Brace, bar close to the legs, back stays flat.' },
  backext: { views: ['side'], sig: 'hip', low: -1, need: TRUNK, lowerFirst: true, track: 'sh', ref: 'hip', phases: ['top', 'lower', 'stretch', 'lift'], muscle: 'hamstrings', label: 'Back extension',
    hi: ['Body in one line at the top', 160, 148], lo: ['Full stretch at the bottom', 120, 135], checks: {}, cue: 'Hinge at the hips, stop in one straight line.' },
  thrust: { views: ['side'], sig: 'hip', low: -1, need: TRUNK, track: 'hip', ref: 'knee', phases: ['bottom', 'drive', 'squeeze', 'lower'], muscle: 'glutes', label: 'Hip thrust',
    hi: ['Hips fully up', 160, 148], checks: {}, cue: 'Hips fully up, hold half a second, two seconds down.' },
  kick: { views: ['side'], sig: 'hip', low: -1, min: 18, need: TRUNK, one: true, track: 'knee', ref: 'hip', phases: ['front', 'push back', 'squeeze', 'return'], muscle: 'glutes', label: 'Hip kickback',
    checks: { swing: [8, 15] }, cue: 'Body still, push the leg back from the hip, slow return.' },
  hipflex: { views: ['side'], sig: 'hip', low: 1, need: TRUNK, one: true, track: 'knee', ref: 'hip', phases: ['bottom', 'raise', 'top', 'lower'], muscle: 'hip flexors', label: 'Knee raise, one leg',
    lo: ['Knee to hip height', 100, 115], checks: { swing: [8, 15] }, cue: 'Stand tall, lift the knee past hip height, slow down.' },
  abduct: { views: ['front', 'back'], sig: 'knees', low: -1, min: 35, need: ['hip', 'knee'], track: 'knee', ref: 'hip', phases: ['closed', 'open', 'hold', 'return'], muscle: 'glutes', label: 'Hip abduction', checks: {}, cue: 'Open wide, hold a moment, slow return.' },
  adduct: { views: ['front', 'back'], sig: 'knees', low: 1, min: 35, need: ['hip', 'knee'], track: 'knee', ref: 'hip', phases: ['open', 'close', 'squeeze', 'return'], muscle: 'adductors', label: 'Hip adduction', checks: {}, cue: 'Full stretch, close with control, slow return.' },
  calf: { views: ['side'], sig: 'rise', low: -1, min: 3, need: ['knee', 'ank', 'heel', 'toe'], track: 'heel', ref: 'toe', phases: ['stretch', 'rise', 'top', 'lower'], muscle: 'calves', label: 'Standing calf raise',
    checks: { knees: [155, 140], rest: [1.5, 0.7] }, cue: 'Two-second pause in the stretch, rise high.' },
  seatcalf: { views: ['side'], sig: 'rise', low: -1, min: 3, need: ['knee', 'ank', 'heel', 'toe'], track: 'heel', ref: 'toe', phases: ['stretch', 'rise', 'top', 'lower'], muscle: 'calves', label: 'Seated calf raise',
    checks: { rest: [1.5, 0.7] }, cue: 'Two-second pause in the stretch, rise high.' },
  calfpress: { views: ['side'], sig: 'ankle', low: -1, min: 12, need: ['knee', 'ank', 'toe'], track: 'toe', ref: 'ank', phases: ['stretch', 'push', 'top', 'lower'], muscle: 'calves', label: 'Calf press',
    checks: { knees: [150, 135], rest: [1.5, 0.7] }, cue: 'Knees almost straight, pause in the stretch, push far.' },
  tib: { views: ['side'], sig: 'ankle', low: 1, min: 10, need: ['knee', 'ank', 'toe'], track: 'toe', ref: 'ank', phases: ['down', 'lift', 'top', 'lower'], muscle: 'shins', label: 'Tibialis raise', checks: {}, cue: 'Lift the toes as high as you can, slow down.' },
  situp: { views: ['side'], sig: 'hip', low: 1, need: TRUNK, track: 'sh', ref: 'hip', phases: ['stretch', 'curl up', 'top', 'lower'], muscle: 'abs', label: 'Sit-up', checks: {}, cue: 'Full stretch, curl up slowly.' },
  crunch: { views: ['side'], sig: 'hip', low: 1, min: 12, need: TRUNK, track: 'sh', ref: 'hip', phases: ['stretch', 'crunch', 'squeeze', 'lower'], muscle: 'abs', label: 'Crunch', checks: {}, cue: 'Ribs to pelvis, squeeze, slow return.' },
  legraise: { views: ['side'], sig: 'hip', low: 1, need: TRUNK, track: 'knee', ref: 'hip', phases: ['bottom', 'raise', 'top', 'lower'], muscle: 'abs', label: 'Leg raise',
    hi: ['Legs long at the bottom', 150, 135], lo: ['Legs high at the top', 105, 120], checks: {}, cue: 'No swing, curl the pelvis up, two seconds down.' },
  rollout: { views: ['side'], sig: 'hip', low: 1, need: TRUNK, lowerFirst: true, track: 'wr', ref: 'knee', phases: ['start', 'roll out', 'long', 'pull back'], muscle: 'abs', label: 'Rollout', checks: {}, cue: 'Ribs down, glutes tight, only as far as the low back stays flat.' },
  twist: { views: ['front', 'back'], sig: 'side', low: 1, min: 25, need: ['wr', 'hip', 'sh'], fast: true, track: 'wr', ref: 'hip', phases: ['one side', 'turn', 'other side', 'back'], muscle: 'obliques', label: 'Twist', checks: {}, cue: 'Turn the chest, not only the arms. One rep is both sides.' },
  bend: { views: ['front', 'back'], sig: 'bend', low: 1, min: 8, need: ['sh', 'hip'], fast: true, track: 'sh', ref: 'hip', phases: ['one side', 'bend', 'other side', 'back'], muscle: 'obliques', label: 'Side bend', checks: {}, cue: 'Bend to the side only, slow both ways.' },
  pallof: { views: ['side'], sig: 'elbow', low: -1, need: ARM, track: 'wr', ref: 'sh', phases: ['chest', 'press', 'hold', 'return'], muscle: 'abs', label: 'Pallof press', hi: ['Arms long', 145, 130], checks: {}, cue: 'Do not let the cable turn you. Hold with long arms.' },
  neck: { views: ['side'], sig: 'head', low: 1, min: 18, need: ['nose', 'ear', 'sh'], track: 'nose', ref: 'sh', phases: ['start', 'curl', 'end', 'return'], muscle: 'neck', label: 'Neck', checks: { swing: [6, 12] }, cue: 'Slow, medium effort. Tingling, sharp pain or dizziness: stop.' },
  wrist: { views: ['side'], sig: 'hand', low: -1, min: 3.5, need: ['el', 'wr', 'idx'], track: 'idx', ref: 'wr', phases: ['stretch', 'curl', 'top', 'lower'], muscle: 'forearms', label: 'Wrist curl', checks: {}, cue: 'Forearm on the pad, only the wrist moves.' },
  power: { views: ['side', 'front', 'back'], sig: 'hands', low: -1, min: 35, need: ['wr', 'hip', 'sh'], fast: true, track: 'wr', ref: 'hip', phases: ['bottom', 'drive', 'top', 'down'], muscle: 'full body', label: 'Power lift', checks: {}, cue: 'Fast and clean. Stop the set when the speed drops.' },
  swing: { views: ['side'], sig: 'hip', low: -1, need: TRUNK, lowerFirst: true, fast: true, track: 'wr', ref: 'hip', phases: ['top', 'back', 'hinge', 'snap'], muscle: 'glutes', label: 'Swing', hi: ['Hips fully open', 160, 148], checks: {}, cue: 'Hinge, snap the hips, the arms only follow.' },
  updown: { views: ['side', 'front', 'back'], sig: 'tall', low: -1, min: 45, need: ['sh', 'ank'], lowerFirst: true, fast: true, track: 'sh', ref: 'ank', phases: ['up', 'down', 'floor', 'rise'], muscle: 'full body', label: 'Down and up', checks: {}, cue: 'Same depth on each rep, land soft.' },
  climber: { views: ['side'], sig: 'hip', low: 1, min: 30, need: TRUNK, one: true, anyLeg: true, fast: true, track: 'knee', ref: 'hip', phases: ['long', 'drive', 'in', 'back'], muscle: 'abs', label: 'Climber', checks: {}, cue: 'Hips low, quick knees. The count is for one leg.' },
  jump: { kind: 'jump', views: ['front', 'side', 'back'], need: ['sh', 'hip', 'toe'], track: 'hip', ref: 'toe', muscle: 'power', label: 'Vertical jump', cue: 'Stand still, dip fast, jump, land soft, reset. Stop when the height drops.' },
  hang: { kind: 'hold', views: ['back', 'front', 'side'], need: ['sh', 'el', 'wr', 'hip'], track: 'sh', ref: 'wr', muscle: 'back', label: 'Hang', cue: 'Arms long. First half loose, second half shoulders down.' },
  lean: { kind: 'hold', views: ['side'], need: ['sh', 'el', 'wr', 'hip', 'ank'], track: 'sh', ref: 'wr', muscle: 'skills', label: 'Planche lean', cue: 'Elbows locked, push the floor away, shoulders past the hands.' },
  plank: { kind: 'hold', views: ['side', 'front', 'back'], need: ['sh', 'hip', 'ank'], track: 'hip', ref: 'ank', muscle: 'abs', label: 'Plank', cue: 'One straight line, glutes tight. The clock stops when the hips drop.' },
  wallsit: { kind: 'hold', views: ['side'], need: ['sh', 'hip', 'knee', 'ank'], track: 'hip', ref: 'knee', muscle: 'quads', label: 'Wall sit', cue: 'Knees at 90 degrees, back flat on the wall.' },
  hollow: { kind: 'hold', views: ['side'], need: ['sh', 'hip', 'ank'], track: 'ank', ref: 'hip', muscle: 'abs', label: 'Hollow or V hold', cue: 'Low back pressed down, shoulders and feet off the floor.' },
  lsit: { kind: 'hold', views: ['side'], need: ['sh', 'el', 'wr', 'hip', 'knee'], track: 'hip', ref: 'wr', muscle: 'skills', label: 'L-sit', cue: 'Arms straight, shoulders pushed down, legs level.' },
  tuck: { kind: 'hold', views: ['side'], need: ['sh', 'el', 'wr', 'hip', 'knee'], track: 'hip', ref: 'wr', muscle: 'skills', label: 'Planche hold', cue: 'Elbows locked, shoulders past the hands, feet off the floor.' },
  lever: { kind: 'hold', views: ['side'], need: ['sh', 'el', 'wr', 'hip'], track: 'hip', ref: 'wr', muscle: 'skills', label: 'Lever hold', cue: 'Arms straight, hips level with the shoulders.' },
  flexhang: { kind: 'hold', views: ['back', 'front', 'side'], need: ['sh', 'el', 'wr'], track: 'sh', ref: 'wr', muscle: 'back', label: 'Bent-arm hang', cue: 'Chin over the bar, shoulders down.' },
  bridge: { kind: 'hold', views: ['side'], need: TRUNK, track: 'hip', ref: 'knee', muscle: 'glutes', label: 'Bridge hold', cue: 'Hips fully up, ribs down.' },
  handstand: { kind: 'hold', views: ['side', 'front', 'back'], need: ['sh', 'el', 'wr', 'hip'], track: 'hip', ref: 'wr', muscle: 'skills', label: 'Handstand', cue: 'Push tall, ribs in, one line.' },
  none: { kind: 'log', views: [], need: [], muscle: 'other', label: 'No camera check', cue: 'A camera cannot check this one. Do it, then log it.' },
};
export const LEFT = 'One arm at a time.';
export const CM = new Set(['rise', 'shrug', 'gap', 'hand', 'hands', 'tall']), PAIR = new Set(['spread', 'knees', 'side']);
const FLOOR = new Set(['pushup', 'plank', 'hollow', 'crunch', 'situp', 'rollout', 'climber', 'nordic', 'thrust', 'bridge', 'tuck', 'lean', 'lsit', 'updown']);
const HIGH = 'on a bench, box or machine, between knee and chest height', LOW = 'on the floor, leaned on your bottle', KIND = {
  arms: [3, 5, HIGH, 'Shoulders, hands and hips in the picture. Your legs can be cut off.'],
  wide: [3, 5, HIGH, 'Both elbows and your hips in the picture. Your legs can be cut off.'],
  high: [3, 5, HIGH, 'Hips and raised hands in the picture. Your legs can be cut off.'],
  hung: [3, 5, HIGH, 'Shoulders to knees in the picture. Your hands can be cut off.'],
  body: [3, 5, 'on a bench or box, between knee and hip height', 'Shoulders to feet in the picture. Your head can be cut off.'],
  tall: [4, 6, 'on a bench or box, at hip height', 'Hands and feet in the picture.'],
  lying: [3, 5, 'on the next bench, or on the floor leaned on your bottle', 'Shoulders, hands and hips in the picture.', 'at your side, level with your chest'],
  floor: [4, 6, LOW, 'Hands, shoulders and hips in the picture. Feet too, if there is room.', 'at your side, level with your chest'],
  mat: [4, 6, LOW, 'Shoulders to knees in the picture. Feet too, if there is room.', 'at your side, level with your hips'],
  legs: [3, 5, 'on the floor or a bench, at about knee height', 'Shoulders to feet in the picture. Your head can be cut off.', 'at your side, level with your knees'],
  feet: [3, 4, LOW, 'Shoulders to feet in the picture.', 'at your side, level with your foot'],
}, WHERE = Object.fromEntries(Object.entries({
  wide: 'lateral upright revfly', high: 'press triceps pulldown pullup straight yraise hang flexhang lever', body: 'squat lunge stepup rdl deadlift kick hipflex wallsit twist bend', tall: 'power swing updown jump handstand',
  lying: 'bench skull pullover', floor: 'pushup lean plank tuck lsit', mat: 'thrust bridge situp crunch rollout climber nordic hollow backext legraise', legs: 'legext legcurl legpress', feet: 'calf seatcalf calfpress tib',
}).flatMap(([k, a]) => a.split(' ').map(x => [x, KIND[k]])));
export const SPOT = L => L.type === 'legraise' && /hanging|captain|to bar/i.test(L.name) ? KIND.hung : L.type === 'fly' ? [...KIND.wide.slice(0, 4), 'in front of you, next to the machine if it blocks you'] : ['abduct', 'adduct'].includes(L.type) ? [...KIND.legs.slice(0, 4), 'in front of you'] : WHERE[L.type] ?? KIND.arms;
const lift = (type, name, group, cue, extra = {}) => {
  const L = { min: 25, kind: 'reps', floor: FLOOR.has(type), ...T[type], type, name, group, ...(cue ? { cue } : {}), ...extra }, ch = { ...T[type].checks, ...extra.checks };
  L.unit = CM.has(L.sig) ? 'cm' : PAIR.has(L.sig) ? '%' : '°'; L.checks = Object.fromEntries(Object.entries(ch).filter(e => e[1]));
  L.proof = Object.keys(PROOF).find(k => PROOF[k].split(' ').includes(type)) ?? 'none';
  L.tally = !!L.fast && !L.hi && !L.lo && !Object.keys(L.checks).length;
  return L;
};

const SEAT = { low: [-0.8, 99], hand: [0, 0.6] };
const BASE = [
  lift('lateral', 'Cable Lateral Raise', 'Shoulders', 'Lead with the elbow, sweep out, stop at shoulder height. Light.', { one: true }),
  lift('lateral', 'Machine Lateral Raise', 'Shoulders', 'Lead with the elbows, stop at shoulder height, slow down.'),
  lift('lateral', 'Dumbbell Lateral Raise', 'Shoulders', 'Pour a jug out to the sides, stop at shoulder height. No swing.'),
  lift('revfly', 'Machine Reverse Fly', 'Shoulders', 'Lead with the elbows, traps stay out, full stretch.', { fit: SEAT }),
  lift('revfly', 'One Arm Cable Reverse Fly', 'Shoulders', 'Sweep out and back, squeeze the rear delt, slow return.', { one: true }),
  lift('revfly', 'One Arm Machine Reverse Fly', 'Shoulders', 'Lead with the elbow, slow return to a full stretch.', { one: true, fit: SEAT }),
  lift('yraise', 'Dumbbell Incline Y Raise', 'Shoulders', 'Thumbs up, shoulder blades down and back. Light.'),
  lift('press', 'Iso-Lateral Shoulder Press', 'Shoulders', 'Two seconds down, no hard lockout. Log the weight per arm.'),
  lift('press', 'Machine Shoulder Press', 'Shoulders', 'Elbows a little forward, two seconds down.'),
  lift('press', 'Seated Dumbbell Shoulder Press', 'Shoulders', 'Two seconds down, no hard lockout.'),
  lift('rotate', 'External Rotation', 'Shoulders', 'Elbow at the side, slow, both sides equal, far from failure. Stop on pain.'),
  lift('bench', 'Incline Dumbbell Bench Press', 'Chest', 'Go deeper than chest level. Two seconds down.'),
  lift('bench', 'Dumbbell Bench Press', 'Chest', 'Blades pinned, elbows about 45 degrees, deep stretch.'),
  lift('chestpress', 'Iso-Lateral Incline Chest Press', 'Chest', 'Full stretch, press up and in, no shrug. Log the total weight.'),
  lift('fly', 'Machine Chest Fly', 'Chest', 'Small elbow bend, full stretch, hard squeeze.', { fit: SEAT }),
  lift('fly', 'Cable Chest Fly', 'Chest', 'Small elbow bend, full stretch, hands finish at collarbone height.'),
  lift('pushup', 'Push Ups', 'Chest', 'One straight line from shoulder to ankle.'),
  lift('pushup', 'Explosive Push-up', 'Athlete', 'Push fast, land soft with bent elbows.', { fast: true }),
  lift('pulldown', 'Lat Pulldown', 'Back', 'Full stretch at the top, drive the elbows down. Lean back only a little.'),
  lift('pulldown', 'Neutral Grip Lat Pulldown', 'Back', 'Shoulders down before you pull, deep stretch at the top.'),
  lift('pullup', 'Pull Ups', 'Back', 'Dead hang, shoulders down, then pull. No swing.'),
  lift('pullup', 'Wide Grip Pull Ups', 'Back', 'Deep stretch at the bottom is the priority. No swing.'),
  lift('pullup', 'Muscle Ups', 'Back', 'Pull high and fast, then press to straight arms.', { fast: true, checks: { kip: [40, 60] } }),
  lift('row', 'Chest Supported Dumbbell Row', 'Back', 'Elbows to your hips, full stretch forward.'),
  lift('row', 'Machine Row', 'Back', 'Elbows to your hips, full stretch forward, slow return.'),
  lift('straight', 'Straight Arm Pulldown', 'Back', 'Soft elbows that do not bend. Sweep down to the thighs.'),
  lift('hang', 'Dead Hang', 'Back', 'First half loose, second half shoulders down.'),
  lift('scap', 'Scap Pull-up', 'Back', 'From a dead hang, shoulders down, elbows straight, slow.'),
  lift('shrug', 'Dumbbell Shrug', 'Traps and neck', 'Arms straight, lift to the ears, hold one second, full stretch down. No rolling.'),
  lift('shrug', 'Wide-Angle Shrug', 'Traps and neck', 'Arms about 30 degrees out. Shrug up and a little back, hold one second.'),
  lift('scap', 'Cable Kelso Shrug', 'Traps and neck', 'Arms straight, only the shoulder blades move. Squeeze one second.'),
  lift('neck', 'Neck Flexion', 'Traps and neck', 'Chin tuck, curl forward, slow. Tingling, sharp pain or dizziness: stop.'),
  lift('neck', 'Neck Extension', 'Traps and neck', 'Push the head back, slow. Tingling, sharp pain or dizziness: stop.', { low: -1 }),
  lift('none', 'Neck Side Hold', 'Traps and neck', 'Ten-second hold on each side, medium effort. Tingling, sharp pain or dizziness: stop.', { muscle: 'neck' }),
  lift('curl', 'Incline Dumbbell Curl', 'Arms', 'Elbow still, full stretch, two seconds down. ' + LEFT, { checks: { drift: [25, 40] } }),
  lift('curl', 'EZ Bar Curl', 'Arms', 'Elbows pinned, squeeze, two seconds down.'),
  lift('curl', 'Hammer Curl', 'Arms', 'Elbow on the pad, no swing, two seconds down. ' + LEFT),
  lift('curl', 'Cable Bicep Curl', 'Arms', 'Elbows pinned, squeeze, two seconds down. ' + LEFT),
  lift('curl', 'Reverse EZ Bar Curl', 'Arms', 'Elbows pinned, slow down.'),
  lift('triceps', 'Cable Overhead Tricep Extension', 'Arms', 'Lean, elbows still, full stretch overhead. ' + LEFT),
  lift('pushdown', 'Tricep Pushdown', 'Arms', 'Elbows pinned to your sides, full lockout.'),
  lift('squat', 'Hack Squat', 'Legs', 'Full depth, two seconds down, knees track the toes.'),
  lift('squat', 'Squat', 'Legs', 'Full depth, two seconds down, heels stay down.', { checks: { path: [11, 17] } }),
  lift('rdl', 'Romanian Deadlift', 'Legs', 'Push the hips back, soft knees, deep hamstring stretch.'),
  lift('legext', 'Leg Extension', 'Legs', 'Lean back a little, squeeze at the top, two seconds down.'),
  lift('legext', 'Single Leg Extension', 'Legs', 'Squeeze at the top, two seconds down.', { one: true }),
  lift('legcurl', 'Seated Leg Curl', 'Legs', 'Full range, two seconds back to the stretch.'),
  lift('nordic', 'Nordic Lower', 'Legs', 'Feet locked, lower slowly, push back up with the hands.'),
  lift('calf', 'Machine Calf Raise', 'Legs', 'Two-second pause in the stretch, rise high.'),
  lift('calf', 'Standing Calf Raise', 'Legs', 'Knee straight, two-second pause in the stretch, rise high.'),
  lift('calfpress', 'Machine Calf Press', 'Legs', 'Knees almost straight, pause in the stretch, push far.'),
  lift('situp', 'Cable Crunch', 'Abs', 'Ribs to pelvis, hips still.', { checks: { hips: [8, 14] } }),
  lift('situp', 'Decline Sit-up', 'Abs', 'Full stretch, curl up slowly.'),
  lift('jump', 'Countermovement Jump', 'Athlete', 'Stand still, dip fast, jump, land soft, reset. Stop when the height drops.'),
  lift('scap', 'Scap Push-up', 'Athlete', 'Elbows locked, push the floor away, hold two seconds.', { floor: true, muscle: 'serratus', low: -1, lowerFirst: true, phases: ['top', 'sink', 'bottom', 'push away'] }),
  lift('lean', 'Planche Lean', 'Athlete', 'Elbows locked, push the floor away, shoulders past the hands.'),
  lift('tuck', 'Tuck Planche Hold', 'Athlete', 'Elbows locked, shoulders past the hands, feet off the floor. Straight-arm holds: 30 to 90 s in one session.'),
  lift('hollow', 'Hollow Body Hold', 'Abs', 'Low back pressed down, shoulders and feet off the floor.'),
  ...['KB Leg Complex', 'Broad Jump', 'Acceleration 15 m', 'Acceleration 20 m'].map(n => lift('none', n, 'Athlete')),
];
const MORE = `
lateral|Shoulders|Seated Dumbbell Lateral Raise;Leaning Dumbbell Lateral Raise[one];One Arm Dumbbell Lateral Raise[one];Incline Side-Lying Lateral Raise[one];Band Lateral Raise;Two Arm Cable Lateral Raise;Behind-the-Back Cable Lateral Raise[one];Plate Lateral Raise;Kettlebell Lateral Raise;Partial Lateral Raise
front|Shoulders|Dumbbell Front Raise;Cable Front Raise;Barbell Front Raise;Plate Front Raise;EZ Bar Front Raise;Band Front Raise;Incline Dumbbell Front Raise
upright|Shoulders|Barbell Upright Row;EZ Bar Upright Row;Dumbbell Upright Row;Cable Upright Row;Smith Machine Upright Row;Kettlebell Upright Row
press|Shoulders|Standing Barbell Overhead Press;Seated Barbell Overhead Press;Smith Machine Shoulder Press;Standing Dumbbell Shoulder Press;One Arm Dumbbell Shoulder Press[one];Arnold Press;Neutral Grip Dumbbell Shoulder Press;Kettlebell Overhead Press[one];Cable Shoulder Press;Landmine Press[one];Z Press;Bottoms-Up Kettlebell Press[one];Band Shoulder Press;Handstand Push-up;Viking Press;Seated Behind-the-Neck Press
revfly|Shoulders|Bent-Over Dumbbell Reverse Fly;Chest Supported Dumbbell Reverse Fly;Cable Reverse Fly;Band Pull-Apart;Seated Bent-Over Reverse Fly
facepull|Shoulders|Cable Face Pull;Band Face Pull;Seated Cable Face Pull;Kettlebell Towel Face Pull
yraise|Shoulders|Cable Y Raise;Prone Y Raise;Band Y Raise;Plate Overhead Raise
rotate|Shoulders|Cable External Rotation;Band External Rotation;Cable Internal Rotation[in];Band Internal Rotation[in]
bench|Chest|Barbell Bench Press;Incline Barbell Bench Press;Decline Barbell Bench Press;Close Grip Bench Press[triceps];Wide Grip Bench Press;Paused Bench Press;Spoto Press;Larsen Press;Floor Press[triceps];Dumbbell Floor Press[triceps];Smith Machine Bench Press;Smith Machine Incline Bench Press;Smith Machine Decline Bench Press;Smith Machine Close Grip Bench Press[triceps];Smith Machine Reverse Grip Incline Press;Decline Dumbbell Bench Press;Neutral Grip Dumbbell Bench Press;Neutral Grip Incline Dumbbell Press;One Arm Dumbbell Bench Press[one];Dumbbell Squeeze Press;Kettlebell Floor Press;JM Press[triceps]
chestpress|Chest|Machine Chest Press;Machine Incline Chest Press;Machine Decline Chest Press;Iso-Lateral Chest Press;Iso-Lateral Decline Chest Press;One Arm Machine Chest Press[one];Standing Cable Chest Press;Seated Cable Chest Press;Incline Cable Chest Press;One Arm Cable Chest Press[one];Band Chest Press;Svend Press
fly|Chest|Low-to-High Cable Fly;High-to-Low Cable Fly;Seated Cable Fly;Dumbbell Fly;Incline Dumbbell Fly;Decline Dumbbell Fly;Incline Cable Fly;One Arm Cable Fly[one];Band Fly;Ring Fly
pushup|Chest|Incline Push-up;Decline Push-up;Wide Push-up;Diamond Push-up[triceps];Deficit Push-up;Weighted Push-up;Knee Push-up;Ring Push-up;Archer Push-up;One Arm Push-up;Pseudo Planche Push-up;Pike Push-up[front delts];Hindu Push-up;TRX Push-up;Band Push-up
dip|Chest|Dips;Chest Dip;Triceps Dip[triceps];Weighted Dip;Assisted Dip;Machine Dip[triceps];Ring Dip;Bench Dip[triceps];Straight Bar Dip
pulldown|Back|Wide Grip Lat Pulldown;Close Grip Lat Pulldown;Underhand Lat Pulldown;V-Bar Lat Pulldown;One Arm Lat Pulldown[one];Iso-Lateral Pulldown;Machine Pulldown;Kneeling One Arm Pulldown[one];Behind-the-Neck Pulldown;Band Pulldown
pullup|Back|Chin Ups;Neutral Grip Pull Ups;Close Grip Pull Ups;Weighted Pull Ups;Weighted Chin Ups;Assisted Pull Ups;Machine Assisted Pull Ups;Band Assisted Pull Ups;Ring Pull Ups;Negative Pull Ups;L-Sit Pull Ups;Archer Pull Ups;Towel Pull Ups;Chest-to-Bar Pull Ups;Commando Pull Ups
row|Back|Barbell Row;Pendlay Row;Underhand Barbell Row;Yates Row;T-Bar Row;Chest Supported T-Bar Row;Landmine Row;Meadows Row[one];Dumbbell Row[one];Two Arm Dumbbell Row;Kroc Row[one];Incline Bench Barbell Row;Seal Row;Smith Machine Row;Seated Cable Row;Wide Grip Seated Cable Row;Close Grip Seated Cable Row;One Arm Cable Row[one];Low-to-High Cable Row;High Cable Row;Iso-Lateral Row;Iso-Lateral High Row;Iso-Lateral Low Row;One Arm Machine Row[one];Chest Supported Wide Row;Inverted Row;TRX Row;Ring Row;Kettlebell Row[one];Renegade Row[one];Band Row;Gorilla Row[one]
straight|Back|Rope Straight Arm Pulldown;One Arm Straight Arm Pulldown[one];Band Straight Arm Pulldown
pullover|Back|Dumbbell Pullover;Cable Pullover;Barbell Pullover;Machine Pullover;Kettlebell Pullover
shrug|Traps and neck|Barbell Shrug;Smith Machine Shrug;Trap Bar Shrug;Cable Shrug;Machine Shrug;Calf Machine Shrug;Behind-the-Back Barbell Shrug;Kettlebell Shrug;Overhead Shrug
scap|Traps and neck|Dumbbell Kelso Shrug;Barbell Kelso Shrug;Machine Kelso Shrug
neck|Traps and neck|Plate Neck Curl;Machine Neck Flexion;Band Neck Flexion;Plate Neck Extension[back];Machine Neck Extension[back];Neck Harness Extension[back];Band Neck Extension[back]
curl|Arms|Barbell Curl;Dumbbell Curl;Seated Dumbbell Curl;One Arm Dumbbell Curl[one];Preacher Curl;Dumbbell Preacher Curl[one];Machine Preacher Curl;Cable Preacher Curl;Machine Bicep Curl;Concentration Curl[one];Spider Curl;Drag Curl;Bayesian Cable Curl[one];Rope Hammer Curl;Dual-Cable Hammer Curl;Cross-Body Hammer Curl[one];Incline Hammer Curl;Preacher Hammer Curl[one];High Cable Curl;Lying Cable Curl;Zottman Curl;Reverse Barbell Curl[forearms];Reverse Dumbbell Curl[forearms];Reverse Cable Curl[forearms];Close Grip Barbell Curl;Wide Grip Barbell Curl;Smith Machine Drag Curl;Band Curl;Kettlebell Curl;TRX Curl;Cheat Curl;Strict Curl
pushdown|Arms|Rope Tricep Pushdown;V-Bar Tricep Pushdown;Straight Bar Tricep Pushdown;One Arm Tricep Pushdown[one];Reverse Grip Tricep Pushdown;Cross-Body Cable Tricep Extension[one];Band Tricep Pushdown;Machine Tricep Extension
triceps|Arms|Dumbbell Overhead Tricep Extension;One Arm Dumbbell Overhead Tricep Extension[one];EZ Bar Overhead Tricep Extension;Rope Overhead Tricep Extension;One Arm Cable Overhead Tricep Extension[one];Band Overhead Tricep Extension;Kettlebell Overhead Tricep Extension;French Press
skull|Arms|EZ Bar Skullcrusher;Barbell Skullcrusher;Dumbbell Skullcrusher;Incline Skullcrusher;Decline Skullcrusher;Cable Skullcrusher;Tate Press;Bodyweight Skullcrusher
kickback|Arms|Dumbbell Tricep Kickback[one];Cable Tricep Kickback[one];Band Tricep Kickback[one]
wrist|Arms|Dumbbell Wrist Curl;Barbell Wrist Curl;Cable Wrist Curl;Dumbbell Reverse Wrist Curl;Barbell Reverse Wrist Curl;Cable Reverse Wrist Curl
none|Arms|Behind-the-Back Wrist Curl[forearms];Wrist Roller[forearms];Hand Gripper[forearms];Plate Pinch[forearms];Finger Curl[forearms];Forearm Pronation and Supination[forearms]
squat|Legs|Front Squat;High Bar Squat;Low Bar Squat;Paused Squat;Box Squat;Bodyweight Squat;Goblet Squat;Dumbbell Squat;Smith Machine Squat;Safety Bar Squat;Zercher Squat;Overhead Squat;Landmine Squat;Belt Squat;Pendulum Squat;Machine V-Squat;Reverse Hack Squat;Barbell Hack Squat;Sumo Squat;Kettlebell Front Squat;Sissy Squat;Pistol Squat[one];Single Leg Box Squat[one];Cossack Squat[one];Shrimp Squat[one];TRX Squat;Tempo Squat;Heel-Elevated Squat;Band Squat
legpress|Legs|Leg Press;Single Leg Press[one];Horizontal Leg Press;Vertical Leg Press;Narrow Stance Leg Press;Wide Stance Leg Press
lunge|Legs|Bulgarian Split Squat;Dumbbell Bulgarian Split Squat;Smith Machine Split Squat;Barbell Split Squat;Dumbbell Split Squat;Walking Lunge;Barbell Lunge;Dumbbell Lunge;Reverse Lunge;Deficit Reverse Lunge;Smith Machine Reverse Lunge;Lateral Lunge;Curtsy Lunge;Jumping Lunge[fast];Front Rack Kettlebell Lunge
stepup|Legs|Step-up;Dumbbell Step-up;Barbell Step-up;High Step-up;Lateral Step-up;Peterson Step-up;Lateral Step-down
legext|Legs|Banded Leg Extension;Cable Leg Extension[one];Reverse Nordic Curl
legcurl|Legs|Lying Leg Curl;Standing Leg Curl[one];Single Leg Seated Curl[one];Single Leg Lying Curl[one];Kneeling Leg Curl[one];Stability Ball Leg Curl;Slider Leg Curl;Dumbbell Leg Curl;Band Leg Curl;Cable Leg Curl[one]
nordic|Legs|Nordic Curl;Assisted Nordic Curl;Glute-Ham Raise
rdl|Legs|Dumbbell Romanian Deadlift;Barbell Romanian Deadlift;Smith Machine Romanian Deadlift;Stiff-Leg Deadlift;Smith Machine Stiff-Leg Deadlift;Single Leg Romanian Deadlift[one];B-Stance Romanian Deadlift;Deficit Romanian Deadlift;Kettlebell Romanian Deadlift;Good Morning;Seated Good Morning;Cable Pull-Through[glutes];Cable Romanian Deadlift;Band Good Morning
deadlift|Legs|Deadlift;Sumo Deadlift;Trap Bar Deadlift;Deficit Deadlift;Rack Pull;Stiff-Leg Rack Pull;Paused Deadlift;Block Pull;Dumbbell Deadlift;Kettlebell Deadlift;Smith Machine Deadlift;Snatch Grip Deadlift;Single Leg Deadlift[one];Suitcase Deadlift
backext|Legs|Back Extension;45 Degree Hip Extension;Weighted Back Extension;Single Leg Back Extension[one];Machine Back Extension;Reverse Hyperextension
thrust|Glutes and hips|Barbell Hip Thrust;Dumbbell Hip Thrust;Smith Machine Hip Thrust;Machine Hip Thrust;Single Leg Hip Thrust[one];B-Stance Hip Thrust;Barbell Glute Bridge;Glute Bridge;Single Leg Glute Bridge[one];Banded Glute Bridge;Frog Pump
kick|Glutes and hips|Cable Glute Kickback;Machine Glute Kickback;Donkey Kick;Band Glute Kickback;Smith Machine Kickback;Quadruped Hip Extension
hipflex|Glutes and hips|Cable Hip Flexion;Band Hip Flexion;Standing Knee Raise;Psoas March
abduct|Glutes and hips|Machine Hip Abduction;Cable Hip Abduction;Band Hip Abduction;Seated Band Hip Abduction
adduct|Glutes and hips|Machine Hip Adduction;Cable Hip Adduction;Band Hip Adduction
none|Glutes and hips|Clamshell[glutes];Fire Hydrant[glutes];Side-Lying Leg Raise[glutes];Banded Lateral Walk[glutes];Copenhagen Plank[adductors]
calf|Legs|Smith Machine Calf Raise;Barbell Calf Raise;Dumbbell Calf Raise;Single Leg Calf Raise[one];Bodyweight Calf Raise;Donkey Calf Raise;Hack Squat Calf Raise
seatcalf|Legs|Seated Calf Raise;Seated Dumbbell Calf Raise;Single Leg Seated Calf Raise[one]
calfpress|Legs|Leg Press Calf Raise;Single Leg Calf Press[one]
tib|Legs|Tibialis Raise;Machine Tibialis Raise;Band Tibialis Raise
situp|Abs|Sit-up;Weighted Sit-up;Butterfly Sit-up;Jackknife Sit-up;V-Up;GHD Sit-up;Machine Crunch;Standing Cable Crunch
crunch|Abs|Crunch;Weighted Crunch;Decline Crunch;Stability Ball Crunch;Oblique Crunch;Bicycle Crunch[fast];Toe Touch Crunch
legraise|Abs|Hanging Leg Raise;Hanging Knee Raise;Captain's Chair Leg Raise;Captain's Chair Knee Raise;Toes to Bar;Lying Leg Raise;Weighted Hanging Knee Raise;Reverse Crunch;Decline Reverse Crunch;Bench Leg Pull-In;Stability Ball Pike;Ab Coaster;Dragon Flag
rollout|Abs|Ab Wheel Rollout;Barbell Rollout;Stability Ball Rollout;TRX Fallout;Standing Ab Wheel Rollout
twist|Abs|Russian Twist;Weighted Russian Twist;Cable Woodchopper;Low-to-High Woodchopper;Landmine Rotation;Machine Torso Rotation;Standing Band Rotation;Windshield Wiper
bend|Abs|Dumbbell Side Bend;Cable Side Bend;45 Degree Side Bend
pallof|Abs|Pallof Press;Band Pallof Press
plank|Abs|Plank;Weighted Plank;Side Plank;High Plank;Long-Lever Plank;Reverse Plank
hollow|Abs|V-Sit Hold;Boat Hold
none|Abs|Dead Bug[abs];Bird Dog[abs];Flutter Kick[abs];Stomach Vacuum[deep core];Hollow Body Rock[abs];Heel Touch[obliques]
power|Full body|Clean;Power Clean;Hang Clean;Hang Power Clean;Clean and Jerk;Clean and Press;Snatch;Power Snatch;Hang Snatch;Push Press;Push Jerk;Split Jerk;High Pull;Thruster;Dumbbell Thruster;Dumbbell Snatch;Kettlebell Clean;Kettlebell Snatch;Kettlebell Clean and Press;Wall Ball;Medicine Ball Slam;Devil Press
swing|Full body|Kettlebell Swing;One Arm Kettlebell Swing;Dumbbell Swing;American Kettlebell Swing
updown|Full body|Burpee;Man Maker;Squat Thrust;Turkish Get-up[rise];Sandbag to Shoulder
climber|Full body|Mountain Climber;High Knees
jump|Athlete|Squat Jump;Vertical Jump;Weighted Squat Jump
none|Athlete|Box Jump;Depth Jump;Pogo Jump;Lateral Bound;Hill Sprint;Sprint;Sled Push;Sled Pull;Farmer's Carry;Suitcase Carry;Overhead Carry;Battle Ropes;Jump Rope;Medicine Ball Throw;Tire Flip;Rope Climb;Bear Crawl
wallsit|Holds and skills|Wall Sit
lsit|Holds and skills|L-Sit;Tuck L-Sit
tuck|Holds and skills|Advanced Tuck Planche;Straddle Planche;Full Planche
lever|Holds and skills|Tuck Front Lever;Advanced Tuck Front Lever;Front Lever;Back Lever
flexhang|Holds and skills|Flexed Arm Hang
hang|Holds and skills|Weighted Dead Hang;Active Hang
bridge|Holds and skills|Glute Bridge Hold;Hip Thrust Hold
handstand|Holds and skills|Handstand Hold;Wall Handstand Hold
none|Holds and skills|Bench Superman Hold;Bodyweight Isometric Hold;Stretch
none|Shoulders|Powell Raise[rear delts];Cable Archer Pull[rear delts];Wall Angels[mid and lower traps]
none|Traps and neck|Chin Tuck[neck]
none|Back|Seated Cable Spinal Extension[back];Floor Back Extension[back]
none|Arms|Floor Plate-Supported Tricep Extension[triceps]
none|Legs|Overcoming Isometric Quarter Squat[quads];Zercher Jefferson Curl[hamstrings];Kneeling Glute Hinge Machine[glutes]
none|Holds and skills|Human Flag[skills];Foam Roller Thoracic Extension[other]
none|Cardio|Treadmill Walk;Incline Treadmill Walk;Treadmill Run;Outdoor Run;Outdoor Walk;Stationary Bike;Rowing Machine;Elliptical;Stair Climber;Assault Bike;Ski Machine;Swimming
none|Abs|Abdominal Draw-In[deep core];Abdominal Brace[deep core];90/90 Breathing[deep core];Pelvic Tilt[deep core];Pelvic Floor Hold[deep core];Bear Plank Hold[deep core];Stir the Pot[abs];Body Saw[abs];TRX Knee Tuck[abs];TRX Pike[abs];Side Hip Dip[obliques];Side Plank Reach-Through[obliques];Kettlebell Windmill[obliques]
plank|Abs|RKC Plank
press|Shoulders|Bradford Press
none|Shoulders|Lu Raise[side delts];Around the World[side delts];Dumbbell Scaption[side delts];Crucifix Hold[side delts];Cuban Press[rotator cuff];Plate Steering Wheel[front delts];Kettlebell Halo[front delts];Serratus Punch[serratus];Serratus Wall Slide[serratus];Trap 3 Raise[mid and lower traps]
pushup|Chest|Push-up Plus
pulldown|Back|Sagittal Pulldown
pullup|Back|Sternum Pull Ups
row|Back|Table Row
curl|Arms|Recline Curl;Goblet Curl;Cannonball Curl
skull|Arms|Band Skullcrusher
none|Arms|Band Finger Extension[forearms];Radial Deviation[forearms];Ulnar Deviation[forearms]
squat|Legs|Spanish Squat
none|Legs|Cable Hinge[hamstrings];Sorensen Hold[back];Heel Walk[shins];Toe Walk[calves];Ankle Eversion[shins];Ankle Inversion[shins];Short Foot[shins];Towel Toe Curl[shins];Single Leg Balance[shins]
none|Glutes and hips|Hip Airplane[glutes];Band Hip External Rotation[glutes];Band Hip Internal Rotation[glutes];Standing Hip Circle[glutes];Hip Hike[glutes];Adductor Squeeze[adductors]
none|Traps and neck|Supine Chin Raise[neck];Resisted Jaw Opening[neck];Isometric Neck Hold[neck];Band Neck Side Flexion[neck];Neck Rotation[neck]
none|Athlete|Tuck Jump;Single Leg Hop;Lateral Hop;Hurdle Hop;Snap Down;A-Skip;Butt Kicks;Shuttle Run;Agility Ladder;Crab Walk;Sandbag Carry;Yoke Walk;Atlas Stone;Log Press;Sledgehammer Swing;Medicine Ball Chest Pass;Medicine Ball Overhead Throw
none|Cardio|Jumping Jacks;Shadow Boxing;Heavy Bag;Hiking;Rucking
none|Stretches|Doorway Chest Stretch;Lat Stretch;Straight-Bar Prayer Stretch;Overhead Triceps Stretch;Cross-Body Shoulder Stretch;Sleeper Stretch;Band Shoulder Dislocate;Upper Trap Stretch;Wrist Stretch;Cat-Cow;Child's Pose;Cobra Stretch;World's Greatest Stretch;Hip Flexor Stretch;Couch Stretch;Quad Stretch;Hamstring Stretch;Calf Stretch;Groin Stretch;Glute Stretch;Pigeon Stretch;90/90 Hip Switch
`;
const TAG = { one: { one: true }, fast: { fast: true }, in: { low: 1 }, back: { low: -1 }, rise: { lowerFirst: false } };
const CUE = {
  'Stomach Vacuum': 'Breathe all the way out, pull the navel back to the spine, hold. Dizzy: stop.', 'Abdominal Draw-In': 'On your back, knees bent. Pull the navel in softly and keep breathing.', 'Abdominal Brace': 'Make the whole waist hard, as before a punch. Keep breathing.',
  '90/90 Breathing': 'Feet on a wall, hips and knees at 90 degrees. Slow breath in through the nose, long breath out, ribs down.', 'Pelvic Tilt': 'Press the low back into the floor or the wall, squeeze the glutes.', 'Pelvic Floor Hold': 'Squeeze as if you stop urine, lift, breathe, let go fully.',
  'Bear Plank Hold': 'Knees one hand high, back flat, keep breathing.', 'Stir the Pot': 'Forearms on the ball, small slow circles, ribs down.', 'Body Saw': 'Forearm plank, rock back and forward, hips still.',
  'TRX Knee Tuck': 'Hips level, knees to the chest, slow back.', 'TRX Pike': 'Legs straight, hips up, slow down.', 'Side Hip Dip': 'Side plank: lower the hip, lift it high.',
  'Side Plank Reach-Through': 'Side plank: reach under you, turn from the ribs.', 'Kettlebell Windmill': 'Eyes on the weight, arm straight up, push the hip out. Light.', 'RKC Plank': 'Pull the elbows to the toes, glutes and abs as hard as you can. 10 to 20 seconds.',
  'Bradford Press': 'Light. Just over the head, front to back.', 'Lu Raise': 'Arms almost straight, palms turn up, lift all the way overhead. Light.', 'Around the World': 'Palms up, wide circle from the thighs to overhead. Light.',
  'Dumbbell Scaption': 'Arms 30 degrees in front of the side, thumbs up, to shoulder height.', 'Crucifix Hold': 'Arms straight out at shoulder height, hold.', 'Cuban Press': 'Elbows up, turn the forearms up, then press. Light.',
  'Plate Steering Wheel': 'Plate at shoulder height, turn it like a wheel.', 'Kettlebell Halo': 'Slow circles around the head, ribs down.', 'Serratus Punch': 'Elbow locked, push the hand to the ceiling, shoulder blade moves only.',
  'Serratus Wall Slide': 'Forearms on the wall, push the wall away, slide up.', 'Trap 3 Raise': 'Chest down, thumb up, lift the arm in line with your ear. Light.', 'Push-up Plus': 'At the top push the floor away and breathe out.',
  'Sagittal Pulldown': 'Elbows stay in front, pull them down to the ribs.', 'Sternum Pull Ups': 'Lean back, bring the chest to the bar.', 'Table Row': 'Body straight under a strong table, pull the chest to the edge. Test the table first.',
  'Recline Curl': 'Lie back on the pad, elbows still, full stretch.', 'Goblet Curl': 'Hold one dumbbell with both hands under the head, elbows still.', 'Cannonball Curl': 'Hold the round part with both hands, elbows still.',
  'Band Finger Extension': 'Band around the fingers, open the hand wide.', 'Radial Deviation': 'Thumb up, lift the hand toward the thumb.', 'Ulnar Deviation': 'Lift the hand toward the little finger.',
  'Spanish Squat': 'Strong band behind the knees, sit straight down, shins upright.', 'Cable Hinge': 'Hips back, arms long, stand up with the glutes.', 'Sorensen Hold': 'Body level, look down, hold.',
  'Heel Walk': 'Toes up all the time, small steps.', 'Toe Walk': 'As high on the toes as you can, small steps.', 'Ankle Eversion': 'Band on the foot, turn the sole outward, slow back.',
  'Ankle Inversion': 'Band on the foot, turn the sole inward, slow back.', 'Short Foot': 'Lift the arch, toes stay flat.', 'Towel Toe Curl': 'Pull a towel toward you with the toes.',
  'Single Leg Balance': 'Foot like a tripod, soft knee. Close the eyes to make it harder.', 'Hip Airplane': 'Lean forward on one leg, open and close the hip slowly.', 'Band Hip External Rotation': 'Seated, knee still, foot swings in.',
  'Band Hip Internal Rotation': 'Seated, knee still, foot swings out.', 'Standing Hip Circle': 'Knee high, big slow circle, body still.', 'Hip Hike': 'Stand on a step, let the free hip drop, lift it.',
  'Adductor Squeeze': 'Squeeze a ball between the knees, 5 seconds each.', 'Supine Chin Raise': 'On your back, tongue on the roof of the mouth, chin to the chest. Pain or tingling: stop.', 'Resisted Jaw Opening': 'Fist under the chin, open against light pressure. Clicks or pain: stop.',
  'Isometric Neck Hold': 'Push the head into your hand, medium effort, no movement.', 'Band Neck Side Flexion': 'Ear to the shoulder, slow. Light.', 'Neck Rotation': 'Turn slowly against light pressure.',
  'Snap Down': 'From tall, drop fast into a quiet landing.', 'Single Leg Hop': 'Land soft and hold.', 'Log Press': 'Roll it up to the chest, then press.',
  'Atlas Stone': 'Hips back, stone in the lap, then stand.', 'Doorway Chest Stretch': 'Forearm on the frame, step through until you feel the chest.', 'Lat Stretch': 'Hold a post, sit the hips back.',
  'Straight-Bar Prayer Stretch': 'Kneel, elbows on a bench, hold a bar, sink the chest.', 'Overhead Triceps Stretch': 'Hand behind the neck, push the elbow back.', 'Cross-Body Shoulder Stretch': 'Pull the arm across the chest.',
  'Sleeper Stretch': 'On your side, press the forearm down gently. No pain in the shoulder.', 'Band Shoulder Dislocate': 'Wide grip, arms straight, over and behind, slow.', 'Upper Trap Stretch': 'Ear to the shoulder, other hand down.',
  'Wrist Stretch': 'Hands on the floor, lean slowly.', 'Cat-Cow': 'Round the back, then arch it, slow.', 'Child\'s Pose': 'Sit on the heels, reach far.',
  'Cobra Stretch': 'Hips down, press the chest up.', 'World\'s Greatest Stretch': 'Long lunge, elbow to the floor, then open the arm up.', 'Hip Flexor Stretch': 'Half kneel, squeeze the back glute, move forward.',
  'Couch Stretch': 'Back shin on the wall, squeeze the glute, stand tall.', 'Quad Stretch': 'Heel to the glute, knees together.', 'Hamstring Stretch': 'Heel on a box, back flat, lean from the hip.',
  'Calf Stretch': 'Heel down, knee straight. Then the same with a bent knee.', 'Groin Stretch': 'Soles together, sit tall.', 'Glute Stretch': 'Ankle over the knee, pull the leg in.',
  'Pigeon Stretch': 'Front shin across, back leg long, chest tall.', '90/90 Hip Switch': 'Sit, both knees at 90 degrees, turn from side to side.',
  'Seated Behind-the-Neck Press': 'Only if you can press the hands flat on the wall behind your head without pain. Light, two seconds down.', 'Copenhagen Plank': 'Time each side, then log the seconds.', 'Farmer\'s Carry': 'Stand tall, short steps. Log the weight per hand.',
  'Windshield Wiper': 'Slow side to side, only as far as you control.', 'Handstand Push-up': 'Slow down, soft head touch, legs still.', 'Sissy Squat': 'Hips long, knees travel forward, slow down.',
  'Reverse Nordic Curl': 'Hips long, lean back slowly, push the shins down.', 'Drag Curl': 'Elbows travel back, the bar stays close to the body.', 'Smith Machine Drag Curl': 'Elbows travel back, the bar stays close to the body.', 'Zottman Curl': 'Curl palms up, turn, lower palms down slowly.', 'Cheat Curl': 'Small swing up, three seconds down.',
  'Reverse Hyperextension': 'Lift the legs to one straight line, slow down.', 'Turkish Get-up': 'Slow. Eyes on the weight. One rep is up and down.', 'Machine Torso Rotation': 'Light and slow. One rep is both sides.', 'Dumbbell Side Bend': 'Optional lift: start light.',
};
const free = { pose: false }, lying = names => Object.fromEntries(names.split(';').map(n => [n, free]));
const EXTRA = {
  ...lying('Recline Curl;Sagittal Pulldown;Sternum Pull Ups;Bradford Press;Spanish Squat;Incline Side-Lying Lateral Raise;Leaning Dumbbell Lateral Raise;Landmine Press;Incline Cable Fly;Spider Curl;Lying Cable Curl;Lying Leg Curl;Single Leg Lying Curl;Stability Ball Leg Curl;Slider Leg Curl;Dumbbell Leg Curl;Band Leg Curl;Kneeling Leg Curl;Donkey Calf Raise;Archer Push-up;Commando Pull Ups'),
  ...Object.fromEntries(['Dumbbell Fly', 'Incline Dumbbell Fly', 'Decline Dumbbell Fly', 'Ring Fly'].map(n => [n, { ...free, lowerFirst: true, phases: ['top', 'open', 'stretch', 'close'], cue: 'Phone at your feet. Small elbow bend, deep stretch, two seconds down.' }])),
  'Drag Curl': { checks: { drift: [60, 80] } }, 'Smith Machine Drag Curl': { checks: { drift: [60, 80] } }, 'High Cable Curl': { ...free, views: ['front', 'side', 'back'], checks: { drift: null } }, 'Cheat Curl': { checks: { swing: [25, 40] } },
  'Preacher Curl': { hi: ['Full stretch at the bottom', 145, 130] }, 'Reverse Nordic Curl': { ...free, lowerFirst: true, floor: true, hi: null, lo: null, checks: { hips: null }, track: 'sh', phases: ['tall', 'lean back', 'bottom', 'rise'] },
  'Sissy Squat': { lo: ['Full depth', 75, 95] }, 'Box Squat': { lo: ['Full depth', 100, 115] }, 'Single Leg Box Squat': { lo: ['Full depth', 105, 120] }, 'Partial Lateral Raise': { hi: null, lo: null },
  'Handstand Push-up': { ...free, lowerFirst: true, track: 'sh', ref: 'wr', phases: ['top', 'lower', 'bottom', 'push'], checks: { swing: null } },
  'Pike Push-up': { checks: { line: null } }, 'Hindu Push-up': { checks: { line: null } }, 'Knee Push-up': { checks: { line: null } },
  'Reverse Crunch': { min: 15, floor: true, hi: null, lo: null }, 'Decline Reverse Crunch': { min: 15, hi: null, lo: null }, 'Bench Leg Pull-In': { hi: ['Legs long at the bottom', 140, 125] }, 'Lying Leg Raise': { floor: true }, 'Stability Ball Pike': { floor: true, lo: null }, 'Ab Coaster': { min: 20, hi: null, lo: null },
  'Dragon Flag': { sig: 'tip', low: -1, lowerFirst: true, min: 20, hi: null, lo: null, floor: true, phases: ['top', 'lower', 'bottom', 'raise'] },
  'Reverse Hyperextension': { lowerFirst: false, track: 'knee', phases: ['hang', 'lift', 'top', 'lower'] }, 'Machine Back Extension': { lowerFirst: false, hi: null, lo: null, phases: ['bent', 'push back', 'long', 'return'] },
  'Inverted Row': { track: 'sh', ref: 'wr' }, 'Table Row': { track: 'sh', ref: 'wr' }, 'TRX Row': { track: 'sh', ref: 'wr' }, 'Ring Row': { track: 'sh', ref: 'wr' },
  'Good Morning': { track: 'sh', ref: 'hip' }, 'Seated Good Morning': { track: 'sh', ref: 'hip', hi: null, lo: null }, 'Band Good Morning': { track: 'sh', ref: 'hip' }, 'Machine Crunch': { min: 15 }, 'Rack Pull': { min: 15 }, 'Block Pull': { min: 15 }, 'Stiff-Leg Rack Pull': { min: 15 },
};
const fit = (f, names) => names.split(';').forEach(n => { EXTRA[n] = { ...EXTRA[n], fit: f }; }), ANY = [-999, 999];
fit({ sh: ANY, high: ANY, low: ANY }, 'Inverted Row;TRX Row;Ring Row;Table Row'); fit({ high: [-99, 1.2] }, 'Iso-Lateral High Row;High Cable Row'); fit({ sh: [0, 0.35], hand: ANY, tilt: ANY }, 'Machine Dip');
fit({ high: [0.3, 99], hand: ANY }, 'Overhead Shrug'); fit({ high: [-99, 0.4] }, 'Calf Machine Shrug;Machine Shrug'); fit({ sh: ANY, turn: ANY, hip: ANY, knee: ANY }, 'Reverse Hyperextension'); fit({ legs: ANY }, 'Standing Cable Crunch;Seated Good Morning');
fit({ sh: [0.08, 99], turn: [8, 999] }, 'Rack Pull;Block Pull;Stiff-Leg Rack Pull'); fit({ apart: ANY }, 'Machine Torso Rotation;Windshield Wiper'); fit({ tilt: ANY }, 'Machine Pullover;Cable Pullover;High Knees;Landmine Squat;Sissy Squat;Band Tricep Kickback;Jackknife Sit-up'); fit({ sh: ANY, hip: ANY }, 'Machine V-Squat;Pendulum Squat;Machine Hip Thrust;Dragon Flag;Stability Ball Pike;Single Leg Box Squat'); fit({ sh: ANY }, 'Machine Crunch;Crunch;V-Up;Toes to Bar;Lateral Step-down');
export const LIFTS = Object.fromEntries(BASE.map(L => [L.name, L]));
for (const row of MORE.trim().split('\n')) {
  const [type, group, names] = row.split('|');
  for (const raw of names.split(';')) {
    const [, name, tag] = raw.match(/^(.+?)(?:\[(.+)\])?$/);
    LIFTS[name] ??= lift(type, name, group, CUE[name], { ...(tag ? TAG[tag] ?? { muscle: tag } : {}), ...EXTRA[name] });
  }
}
export const own = ({ name, type, one }) => lift(Object.hasOwn(T, type ?? '') ? type : 'none', name, 'My own lifts', '', { one: !!one, own: true });
const ALSO = [[/romanian/i, 'rdl'], [/overhead press|shoulder press/i, 'ohp military'], [/machine chest fly/i, 'pec deck butterfly'], [/machine reverse fly/i, 'reverse pec deck rear delt'], [/reverse fly/i, 'rear delt raise'], [/dumbbell/i, 'db'], [/barbell/i, 'bb bar'], [/kettlebell/i, 'kb'],
  [/tricep/i, 'triceps'], [/bicep/i, 'biceps'], [/pushdown/i, 'pressdown'], [/skullcrusher/i, 'lying triceps extension skull crusher'], [/pull ups|pull-up|chin ups/i, 'pullup chinup'], [/push ups|push-up/i, 'pushup'], [/lateral raise/i, 'side raise laterals delt'], [/straight arm/i, 'lat prayer'],
  [/low-to-high|incline cable/i, 'upper chest'], [/bulgarian/i, 'rear foot elevated rfess'], [/countermovement/i, 'cmj vertical'], [/calf press/i, 'leg press calf'], [/hip thrust/i, 'glute'], [/cable fly|chest fly/i, 'crossover'], [/good morning/i, 'hinge'], [/captain/i, 'roman chair'], [/iso-lateral/i, 'hammer strength mts plate loaded'], [/bayesian/i, 'behind the back curl'], [/meadows|landmine/i, 'long bar'], [/v-squat/i, 'power squat'], [/smith/i, 'multipower'],
  [/vacuum|draw-in|abdominal brace|dead bug/i, 'tva transverse abdominis inner corset inner core deep abs waist'], [/90\/90 breathing/i, 'diaphragm'], [/pelvic floor/i, 'kegel'], [/pelvic tilt/i, 'pelvic tuck'], [/lateral walk/i, 'monster walk'], [/bicycle crunch/i, 'air bike'], [/stretch|cat-cow|child|dislocate|hip switch/i, 'stretch mobility warm up'], [/ankle|short foot|toe curl|heel walk|toe walk|balance/i, 'foot feet ankle'], [/hip hike/i, 'pelvic drop'], [/snap down/i, 'landing']];
const plain = s => s.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const hay = L => L.hay ??= ' ' + plain([L.name, L.group, L.muscle, L.label, ...ALSO.filter(([r]) => r.test(L.name)).map(a => a[1])].join(' '));
export function find(query, list = Object.values(LIFTS)) {
  const words = plain(query).split(' ').filter(Boolean).map(w => w.length > 3 ? w.replace(/s$/, '') : w), first = plain(query);
  const hits = list.filter(L => words.every(w => hay(L).includes(' ' + w) || (w.length > 3 && hay(L).replace(/ /g, '').includes(w))));
  return first ? hits.sort((a, b) => rank(b, first, words) - rank(a, first, words)) : hits;
}
const rank = (L, q, words) => { const n = plain(L.name); return (n === q) * 100 + n.startsWith(q) * 20 + words.filter(w => (' ' + n).includes(' ' + w)).length * 5 - n.length / 50; };
