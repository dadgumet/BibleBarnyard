// Video data structure
const videosData = {
    'Bible Barnyard': {
        emoji: '🌾',
        seasons: {
            'Season 1 Bible Barnyard': {
                emoji: '🌱',
                // gridLayout defines how categories are arranged in columns.
                // Each inner array is one column; values are category keys.
                gridLayout: [
                    ['Love', 'Truth', 'Joy', 'Parents', 'Lying', 'Peace', 'Why Bad Things Happen'],
                    ['Kindness', 'Sharing', 'Anger', 'Angels', 'Cheating', 'Obeying', 'Rebellion','Patience', 'Giving'],
                    [ 'Siblings', 'Excuses', 'Selfishness', 'Promises', 'Happiness', 'BibleStories1', 'WhyWeHurt', 'Consequences', 'Sin', 'Handoff']
                ],
                categories: {
            'Love': {
                emoji: '❤️',
                episodes: 'Episodes 1-8',
                bibleBooks: 'Genesis–Numbers',
                videos: [
                    { id: 'love1', title: 'Love 1 of 8', stream: 'https://assets.biblebarnyard.com/series/A/A01ALove_s.mp4', download: 'https://assets.biblebarnyard.com/series/A/A01ALove_d.mp4' },
                    { id: 'love2', title: 'Love 2 of 8', stream: 'https://assets.biblebarnyard.com/series/A/A01BLove_s.mp4', download: 'https://assets.biblebarnyard.com/series/A/A01BLove_d.mp4' },
                    { id: 'love3', title: 'Love 3 of 8', stream: 'https://assets.biblebarnyard.com/series/A/A02ALove_s.mp4', download: 'https://assets.biblebarnyard.com/series/A/A02ALove_d.mp4' },
                    { id: 'love4', title: 'Love 4 of 8', stream: 'https://assets.biblebarnyard.com/series/A/A02BLove_s.mp4', download: 'https://assets.biblebarnyard.com/series/A/A02BLove_d.mp4' },
                    { id: 'love5', title: 'Love 5 of 8', stream: 'https://assets.biblebarnyard.com/series/A/A03ALove_s.mp4', download: 'https://assets.biblebarnyard.com/series/A/A03ALove_d.mp4' },
                    { id: 'love6', title: 'Love 6 of 8', stream: 'https://assets.biblebarnyard.com/series/A/A03BLove_s.mp4', download: 'https://assets.biblebarnyard.com/series/A/A03BLove_d.mp4' },
                    { id: 'love7', title: 'Love 7 of 8', stream: 'https://assets.biblebarnyard.com/series/A/A04ALove_s.mp4', download: 'https://assets.biblebarnyard.com/series/A/A04ALove_d.mp4' },
                    { id: 'love8', title: 'Love 8 of 8', stream: 'https://assets.biblebarnyard.com/series/A/A04BLove_s.mp4', download: 'https://assets.biblebarnyard.com/series/A/A04BLove_d.mp4' }
                ]
            },
            'Truth': {
                emoji: '✨',
                episodes: 'Episodes 9-16',
                bibleBooks: 'Leviticus–Joshua',
                videos: [
                    { id: 'truth1', title: 'Truth 1 of 8', stream: 'https://assets.biblebarnyard.com/series/A/A05ATruth_s.mp4', download: 'https://assets.biblebarnyard.com/series/A/A05ATruth_d.mp4' },
                    { id: 'truth2', title: 'Truth 2 of 8', stream: 'https://assets.biblebarnyard.com/series/A/A05BTruth_s.mp4', download: 'https://assets.biblebarnyard.com/series/A/A05BTruth_d.mp4' },
                    { id: 'truth3', title: 'Truth 3 of 8', stream: 'https://assets.biblebarnyard.com/series/A/A06ATruth_s.mp4', download: 'https://assets.biblebarnyard.com/series/A/A06ATruth_d.mp4' },
                    { id: 'truth4', title: 'Truth 4 of 8', stream: 'https://assets.biblebarnyard.com/series/A/A06BTruth_s.mp4', download: 'https://assets.biblebarnyard.com/series/A/A06BTruth_d.mp4' },
                    { id: 'truth5', title: 'Truth 5 of 8', stream: 'https://assets.biblebarnyard.com/series/A/A07ATruth_s.mp4', download: 'https://assets.biblebarnyard.com/series/A/A07ATruth_d.mp4' },
                    { id: 'truth6', title: 'Truth 6 of 8', stream: 'https://assets.biblebarnyard.com/series/A/A07BTruth_s.mp4', download: 'https://assets.biblebarnyard.com/series/A/A07BTruth_d.mp4' },
                    { id: 'truth7', title: 'Truth 7 of 8', stream: 'https://assets.biblebarnyard.com/series/A/A08ATruth_s.mp4', download: 'https://assets.biblebarnyard.com/series/A/A08ATruth_d.mp4' },
                    { id: 'truth8', title: 'Truth 8 of 8', stream: 'https://assets.biblebarnyard.com/series/A/A08BTruth_s.mp4', download: 'https://assets.biblebarnyard.com/series/A/A08BTruth_d.mp4' }
                ]
            },
            'Joy': {
                emoji: '😊',
                episodes: 'Episodes 17-20',
                bibleBooks: 'Judges',
                videos: [
                    { id: 'joy1', title: 'Joy 1 of 4', stream: 'https://assets.biblebarnyard.com/series/A/A09AJoy_s.mp4', download: 'https://assets.biblebarnyard.com/series/A/A09AJoy_d.mp4' },
                    { id: 'joy2', title: 'Joy 2 of 4', stream: 'https://assets.biblebarnyard.com/series/A/A09BJoy_s.mp4', download: 'https://assets.biblebarnyard.com/series/A/A09BJoy_d.mp4' },
                    { id: 'joy3', title: 'Joy 3 of 4', stream: 'https://assets.biblebarnyard.com/series/A/A10AJoy_s.mp4', download: 'https://assets.biblebarnyard.com/series/A/A10AJoy_d.mp4' },
                    { id: 'joy4', title: 'Joy 4 of 4', stream: 'https://assets.biblebarnyard.com/series/A/A10BJoy_s.mp4', download: 'https://assets.biblebarnyard.com/series/A/A10BJoy_d.mp4' }
                ]
            },
            'Parents': {
                emoji: '👨‍👩‍👧‍👦',
                episodes: 'Episodes 21-24',
                bibleBooks: 'Judges–Ruth',
                videos: [
                    { id: 'parents1', title: 'Parents 1 of 4', stream: 'https://assets.biblebarnyard.com/series/A/A11AParents_s.mp4', download: 'https://assets.biblebarnyard.com/series/A/A11AParents_d.mp4' },
                    { id: 'parents2', title: 'Parents 2 of 4', stream: 'https://assets.biblebarnyard.com/series/A/A11BParents_s.mp4', download: 'https://assets.biblebarnyard.com/series/A/A11BParents_d.mp4' },
                    { id: 'parents3', title: 'Parents 3 of 4', stream: 'https://assets.biblebarnyard.com/series/A/A12AParents_s.mp4', download: 'https://assets.biblebarnyard.com/series/A/A12AParents_d.mp4' },
                    { id: 'parents4', title: 'Parents 4 of 4', stream: 'https://assets.biblebarnyard.com/series/A/A12BParents_s.mp4', download: 'https://assets.biblebarnyard.com/series/A/A12BParents_d.mp4' }
                ]
            },
            'Lying': {
                emoji: '🤥',
                episodes: 'Episodes 25-28',
                bibleBooks: 'Ruth',
                videos: [
                    { id: 'lying1', title: 'Lying 1 of 4', stream: 'https://assets.biblebarnyard.com/series/A/A13ALying_s.mp4', download: 'https://assets.biblebarnyard.com/series/A/A13ALying_d.mp4' },
                    { id: 'lying2', title: 'Lying 2 of 4', stream: 'https://assets.biblebarnyard.com/series/A/A13BLying_s.mp4', download: 'https://assets.biblebarnyard.com/series/A/A13BLying_d.mp4' },
                    { id: 'lying3', title: 'Lying 3 of 4', stream: 'https://assets.biblebarnyard.com/series/A/A14ALying_s.mp4', download: 'https://assets.biblebarnyard.com/series/A/A14ALying_d.mp4' },
                    { id: 'lying4', title: 'Lying 4 of 4', stream: 'https://assets.biblebarnyard.com/series/A/A14BLying_s.mp4', download: 'https://assets.biblebarnyard.com/series/A/A14BLying_d.mp4' }
                ]
            },
            'Why Bad Things Happen': {
                emoji: '❓',
                episodes: 'Episodes 29-32',
                bibleBooks: '1st and 2nd Samuel',
                videos: [
                    { id: 'whybad1', title: 'Why Bad Things Happen 1 of 4', stream: 'https://assets.biblebarnyard.com/series/A/A15ABadThings_s.mp4', download: 'https://assets.biblebarnyard.com/series/A/A15ABadThings_d.mp4' },
                    { id: 'whybad2', title: 'Why Bad Things Happen 2 of 4', stream: 'https://assets.biblebarnyard.com/series/A/A15BBadThings_s.mp4', download: 'https://assets.biblebarnyard.com/series/A/A15BBadThings_d.mp4' },
                    { id: 'whybad3', title: 'Why Bad Things Happen 3 of 4', stream: 'https://assets.biblebarnyard.com/series/A/A16ABadThings_s.mp4', download: 'https://assets.biblebarnyard.com/series/A/A16ABadThings_d.mp4' },
                    { id: 'whybad4', title: 'Why Bad Things Happen 4 of 4', stream: 'https://assets.biblebarnyard.com/series/A/A16BBadThings_s.mp4', download: 'https://assets.biblebarnyard.com/series/A/A16BBadThings_d.mp4' }
                ]
            },
            'Kindness': {
                emoji: '🤝',
                episodes: 'Episodes 33-36',
                bibleBooks: '2nd Samuel–1st Kings',
                videos: [
                    { id: 'kindness1', title: 'Kindness 1 of 8', stream: 'https://assets.biblebarnyard.com/series/A/A17AKindness_s.mp4', download: 'https://assets.biblebarnyard.com/series/A/A17AKindness_d.mp4' },
                    { id: 'kindness2', title: 'Kindness 2 of 8', stream: 'https://assets.biblebarnyard.com/series/A/A17BKindness_s.mp4', download: 'https://assets.biblebarnyard.com/series/A/A17BKindness_d.mp4' },
                    { id: 'kindness3', title: 'Kindness 3 of 8', stream: 'https://assets.biblebarnyard.com/series/A/A18AKindness_s.mp4', download: 'https://assets.biblebarnyard.com/series/A/A18AKindness_d.mp4' },
                    { id: 'kindness4', title: 'Kindness 4 of 8', stream: 'https://assets.biblebarnyard.com/series/A/A18BKindness_s.mp4', download: 'https://assets.biblebarnyard.com/series/A/A18BKindness_d.mp4' },
                ]
            },
            'Sharing': {
                emoji: '🤲',
                episodes: 'Episodes 37-40',
                bibleBooks: '1st Kings',
                videos: [
                    { id: 'sharing1', title: 'Sharing 1 of 4', stream: 'https://assets.biblebarnyard.com/series/A/A19ASharing_s.mp4', download: 'https://assets.biblebarnyard.com/series/A/A19ASharing_d.mp4' },
                    { id: 'sharing2', title: 'Sharing 2 of 4', stream: 'https://assets.biblebarnyard.com/series/A/A19BSharing_s.mp4', download: 'https://assets.biblebarnyard.com/series/A/A19BSharing_d.mp4' },
                    { id: 'sharing3', title: 'Sharing 3 of 4', stream: 'https://assets.biblebarnyard.com/series/A/A20ASharing_s.mp4', download: 'https://assets.biblebarnyard.com/series/A/A20ASharing_d.mp4' },
                    { id: 'sharing4', title: 'Sharing 4 of 4', stream: 'https://assets.biblebarnyard.com/series/A/A20BSharing_s.mp4', download: 'https://assets.biblebarnyard.com/series/A/A20BSharing_d.mp4' },
                ]
            },
            'Anger': {
                emoji: '😡',
                episodes: 'Episodes 41-44',
                bibleBooks: '1st Kings-2nd Kings',
                videos: [
                    { id: 'anger1', title: 'Anger 1 of 4', stream: 'https://assets.biblebarnyard.com/series/A/A21AAnger_s.mp4', download: 'https://assets.biblebarnyard.com/series/A/A21AAnger_d.mp4' },
                    { id: 'anger2', title: 'Anger 2 of 4', stream: 'https://assets.biblebarnyard.com/series/A/A21BAnger_s.mp4', download: 'https://assets.biblebarnyard.com/series/A/A21BAnger_d.mp4' },
                    { id: 'anger3', title: 'Anger 3 of 4', stream: 'https://assets.biblebarnyard.com/series/A/A22AAnger_s.mp4', download: 'https://assets.biblebarnyard.com/series/A/A22AAnger_d.mp4' },
                    { id: 'anger4', title: 'Anger 4 of 4', stream: 'https://assets.biblebarnyard.com/series/A/A22BAnger_s.mp4', download: 'https://assets.biblebarnyard.com/series/A/A22BAnger_d.mp4' }
                ]
            },
            'Angels': {
                emoji: '😇',
                episodes: 'Episodes 45-46',
                bibleBooks: '2nd Kings',
                videos: [
                    { id: 'angels1', title: 'Angels 1 of 2', stream: 'https://assets.biblebarnyard.com/series/A/A23AAngels_s.mp4', download: 'https://assets.biblebarnyard.com/series/A/A23AAngels_d.mp4' },
                    { id: 'angels2', title: 'Angels 2 of 2', stream: 'https://assets.biblebarnyard.com/series/A/A23BAngels_s.mp4', download: 'https://assets.biblebarnyard.com/series/A/A23BAngels_d.mp4' }
                ]                
            },
            'Cheating': {
                emoji: '🤥',
                episodes: 'Episodes 47-48',
                bibleBooks: '2nd Kings',
                videos: [
                    { id: 'cheating1', title: 'Cheating 1 of 2', stream: 'https://assets.biblebarnyard.com/series/A/A24ACheating_s.mp4', download: 'https://assets.biblebarnyard.com/series/A/A24ACheating_d.mp4' },
                    { id: 'cheating2', title: 'Cheating 2 of 2', stream: 'https://assets.biblebarnyard.com/series/A/A24BCheating_s.mp4', download: 'https://assets.biblebarnyard.com/series/A/A24BCheating_d.mp4' }
                ]
            },
            'Peace': {
                emoji: '🕊️',
                episodes: 'Episodes 49-52',
                bibleBooks: '1st Chronicles',
                videos: [
                    { id: 'peace1', title: 'Peace 1 of 4', stream: 'https://assets.biblebarnyard.com/series/A/A25APeace_s.mp4', download: 'https://assets.biblebarnyard.com/series/A/A25APeace_d.mp4' },
                    { id: 'peace2', title: 'Peace 2 of 4', stream: 'https://assets.biblebarnyard.com/series/A/A25BPeace_s.mp4', download: 'https://assets.biblebarnyard.com/series/A/A25BPeace_d.mp4' },
                    { id: 'peace3', title: 'Peace 3 of 4', stream: 'https://assets.biblebarnyard.com/series/A/A26APeace_s.mp4', download: 'https://assets.biblebarnyard.com/series/A/A26APeace_d.mp4' },
                    { id: 'peace4', title: 'Peace 4 of 4', stream: 'https://assets.biblebarnyard.com/series/A/A26BPeace_s.mp4', download: 'https://assets.biblebarnyard.com/series/A/A26BPeace_d.mp4' }
                ]
            },
            'Obeying': {
                emoji: '🫡',
                episodes: 'Episodes 53-56',
                bibleBooks: '1st Chronicles-2nd Chronicles',
                videos: [
                    { id: 'obeying1', title: 'Obeying 1 of 4', stream: 'https://assets.biblebarnyard.com/series/A/A27AObeying_s.mp4', download: 'https://assets.biblebarnyard.com/series/A/A27AObeying_d.mp4' },
                    { id: 'obeying2', title: 'Obeying 2 of 4', stream: 'https://assets.biblebarnyard.com/series/A/A27BObeying_s.mp4', download: 'https://assets.biblebarnyard.com/series/A/A27BObeying_d.mp4' },
                    { id: 'obeying3', title: 'Obeying 3 of 4', stream: 'https://assets.biblebarnyard.com/series/A/A28AObeying_s.mp4', download: 'https://assets.biblebarnyard.com/series/A/A28AObeying_d.mp4' },
                    { id: 'obeying4', title: 'Obeying 4 of 4', stream: 'https://assets.biblebarnyard.com/series/A/A28BObeying_s.mp4', download: 'https://assets.biblebarnyard.com/series/A/A28BObeying_d.mp4' }
                ]
            },
            'Rebellion': {
                emoji: '🔥',
                episodes: 'Episodes 57-60',
                bibleBooks: '2nd Chronicles',
                videos: [
                    { id: 'rebellion1', title: 'Rebellion 1 of 4', stream: 'https://assets.biblebarnyard.com/series/A/A29ARebellion_s.mp4', download: 'https://assets.biblebarnyard.com/series/A/A29ARebellion_d.mp4' },
                    { id: 'rebellion2', title: 'Rebellion 2 of 4', stream: 'https://assets.biblebarnyard.com/series/A/A29BRebellion_s.mp4', download: 'https://assets.biblebarnyard.com/series/A/A29BRebellion_d.mp4' },
                    { id: 'rebellion3', title: 'Rebellion 3 of 4', stream: 'https://assets.biblebarnyard.com/series/A/A30ARebellion_s.mp4', download: 'https://assets.biblebarnyard.com/series/A/A30ARebellion_d.mp4' },
                    { id: 'rebellion4', title: 'Rebellion 4 of 4', stream: 'https://assets.biblebarnyard.com/series/A/A30BRebellion_s.mp4', download: 'https://assets.biblebarnyard.com/series/A/A30BRebellion_d.mp4' }
                ]
            },
            'Patience': {
                emoji: '⏳',
                episodes: 'Episodes 61-64',
                bibleBooks: 'Ezra',
                videos: [
                    { id: 'patience1', title: 'Patience 1 of 4', stream: 'https://assets.biblebarnyard.com/series/A/A31APatience_s.mp4', download: 'https://assets.biblebarnyard.com/series/A/A31APatience_d.mp4' },
                    { id: 'patience2', title: 'Patience 2 of 4', stream: 'https://assets.biblebarnyard.com/series/A/A31BPatience_s.mp4', download: 'https://assets.biblebarnyard.com/series/A/A31BPatience_d.mp4' },
                    { id: 'patience3', title: 'Patience 3 of 4', stream: 'https://assets.biblebarnyard.com/series/A/A32APatience_s.mp4', download: 'https://assets.biblebarnyard.com/series/A/A32APatience_d.mp4' },
                    { id: 'patience4', title: 'Patience 4 of 4', stream: 'https://assets.biblebarnyard.com/series/A/A32BPatience_s.mp4', download: 'https://assets.biblebarnyard.com/series/A/A32BPatience_d.mp4' }
                ]
            }
            ,
            'Giving': {
                emoji: '💝',
                episodes: 'Episodes 65-68',
                bibleBooks: 'Nehemiah',
                videos: [
                    { id: 'giving1', title: 'Giving 1 of 4', stream: 'https://assets.biblebarnyard.com/series/A/A33AGiving_s.mp4', download: 'https://assets.biblebarnyard.com/series/A/A33AGiving_d.mp4' },
                    { id: 'giving2', title: 'Giving 2 of 4', stream: 'https://assets.biblebarnyard.com/series/A/A33BGiving_s.mp4', download: 'https://assets.biblebarnyard.com/series/A/A33BGiving_d.mp4' },
                    { id: 'giving3', title: 'Giving 3 of 4', stream: 'https://assets.biblebarnyard.com/series/A/A34AGiving_s.mp4', download: 'https://assets.biblebarnyard.com/series/A/A34AGiving_d.mp4' },
                    { id: 'giving4', title: 'Giving 4 of 4', stream: 'https://assets.biblebarnyard.com/series/A/A34BGiving_s.mp4', download: 'https://assets.biblebarnyard.com/series/A/A34BGiving_d.mp4' }
                ]
            }
            ,
            'Siblings': {
                emoji: '🐣',
                episodes: 'Episodes 69-72',
                bibleBooks: 'Nehemiah',
                videos: [
                    { id: 'siblings1', title: 'Siblings 1 of 4', stream: 'https://assets.biblebarnyard.com/series/A/A35ASiblings_s.mp4', download: 'https://assets.biblebarnyard.com/series/A/A35ASiblings_d.mp4' },
                    { id: 'siblings2', title: 'Siblings 2 of 4', stream: 'https://assets.biblebarnyard.com/series/A/A35BSiblings_s.mp4', download: 'https://assets.biblebarnyard.com/series/A/A35BSiblings_d.mp4' },
                    { id: 'siblings3', title: 'Siblings 3 of 4', stream: 'https://assets.biblebarnyard.com/series/A/A36ASibling_s.mp4', download: 'https://assets.biblebarnyard.com/series/A/A36ASibling_d.mp4' },
                    { id: 'siblings4', title: 'Siblings 4 of 4', stream: 'https://assets.biblebarnyard.com/series/A/A36BSiblings_s.mp4', download: 'https://assets.biblebarnyard.com/series/A/A36BSiblings_d.mp4' }
                ]
            },
            'Excuses': {
                emoji: '🤥',
                episodes: 'Episodes 73-76',
                bibleBooks: 'Esther',
                videos: [
                    { id: 'excuses1', title: 'Excuses 1 of 4', stream: 'https://assets.biblebarnyard.com/series/A/A37AExcuses_s.mp4', download: 'https://assets.biblebarnyard.com/series/A/A37AExcuses_d.mp4' },
                    { id: 'excuses2', title: 'Excuses 2 of 4', stream: 'https://assets.biblebarnyard.com/series/A/A37BExcuses_s.mp4', download: 'https://assets.biblebarnyard.com/series/A/A37BExcuses_d.mp4' },
                    { id: 'excuses3', title: 'Excuses 3 of 4', stream: 'https://assets.biblebarnyard.com/series/MisfitGrotto/A38AExcuses_s.mp4', download: 'https://assets.biblebarnyard.com/series/MisfitGrotto/A38AExcuses_d.mp4' },
                    { id: 'excuses4', title: 'Excuses 4 of 4', stream: 'https://assets.biblebarnyard.com/series/A/A38BExcuses_s.mp4', download: 'https://assets.biblebarnyard.com/series/A/A38BExcuses_d.mp4' }
                ]
            },
            'Selfishness': {
                emoji: '😒',
                episodes: 'Episodes 77-80',
                bibleBooks: 'Esther',
                videos: [
                    { id: 'selfishness1', title: 'Selfishness 1 of 4', stream: 'https://assets.biblebarnyard.com/series/A/A39ASelfishness_s.mp4', download: 'https://assets.biblebarnyard.com/series/A/A39ASelfishness_d.mp4' },
                    { id: 'selfishness2', title: 'Selfishness 2 of 4', stream: 'https://assets.biblebarnyard.com/series/A/A39BSelfishness_s.mp4', download: 'https://assets.biblebarnyard.com/series/A/A39BSelfishness_d.mp4' },
                    { id: 'selfishness3', title: 'Selfishness 3 of 4', stream: 'https://assets.biblebarnyard.com/series/A/A40ASelfishness_s.mp4', download: 'https://assets.biblebarnyard.com/series/A/A40ASelfishness_d.mp4' },
                    { id: 'selfishness4', title: 'Selfishness 4 of 4', stream: 'https://assets.biblebarnyard.com/series/A/A40BSelfishness_s.mp4', download: 'https://assets.biblebarnyard.com/series/A/A40BSelfishness_d.mp4' }
                ]
            },
            'Promises':{
                emoji: '🔒',
                episodes: 'Episodes 81-84',
                bibleBooks: 'Job',
                videos: [
                    { id: 'promises1', title: 'Promises 1 of 4', stream: 'https://assets.biblebarnyard.com/series/A/A41APromises_s.mp4', download: 'https://assets.biblebarnyard.com/series/A/A41APromises_d.mp4' },
                    { id: 'promises2', title: 'Promises 2 of 4', stream: 'https://assets.biblebarnyard.com/series/A/A41BPromises_s.mp4', download: 'https://assets.biblebarnyard.com/series/A/A41BPromises_d.mp4' },
                    { id: 'promises3', title: 'Promises 3 of 4', stream: 'https://assets.biblebarnyard.com/series/A/A42APromises_s.mp4', download: 'https://assets.biblebarnyard.com/series/A/A42APromises_d.mp4' },
                    { id: 'promises4', title: 'Promises 4 of 4', stream: 'https://assets.biblebarnyard.com/series/A/A42BPromises_s.mp4', download: 'https://assets.biblebarnyard.com/series/A/A42BPromises_d.mp4' },
                    
                ]
            },
            'Happiness':{
                emoji: '😄',
                episodes: 'Episodes 85-88',
                bibleBooks: 'Psalms',
                videos: [
                    { id: 'happiness1', title: 'Happiness 1 of 4', stream: 'https://assets.biblebarnyard.com/series/A/A43AHappiness_s.mp4', download: 'https://assets.biblebarnyard.com/series/A/A43AHappiness_d.mp4' },
                    { id: 'happiness2', title: 'Happiness 2 of 4', stream: 'https://assets.biblebarnyard.com/series/A/A43BHappiness_s.mp4', download: 'https://assets.biblebarnyard.com/series/A/A43BHappiness_d.mp4' },
                    { id: 'happiness3', title: 'Happiness 3 of 4', stream: 'https://assets.biblebarnyard.com/series/A/A44AHappiness_s.mp4', download: 'https://assets.biblebarnyard.com/series/A/A44AHappiness_d.mp4' },
                    { id: 'happiness4', title: 'Happiness 4 of 4', stream: 'https://assets.biblebarnyard.com/series/A/A44BHappiness_s.mp4', download: 'https://assets.biblebarnyard.com/series/A/A44BHappiness_d.mp4' },
                    
                ]
            },
            'BibleStories1':{
                emoji: '📖',
                episodes: 'Episodes 89-92',
                bibleBooks: 'Psalms',
                videos: [
                    { id: 'biblestories1', title: 'Bible Stories 1 of 4', stream: 'https://assets.biblebarnyard.com/series/A/A45ABibleStories_s.mp4', download: 'https://assets.biblebarnyard.com/series/A/A45ABibleStories_d.mp4' },
                    { id: 'biblestories2', title: 'Bible Stories 2 of 4', stream: 'https://assets.biblebarnyard.com/series/MisfitGrotto/A45BBibleStories_s.mp4', download: 'https://assets.biblebarnyard.com/series/MisfitGrotto/A45BBibleStories_d.mp4' },
                    { id: 'biblestories3', title: 'Bible Stories 3 of 4', stream: 'https://assets.biblebarnyard.com/series/A/A46ABibleStories_s.mp4', download: 'https://assets.biblebarnyard.com/series/A/A46ABibleStories_d.mp4' },
                    { id: 'biblestories4', title: 'Bible Stories 4 of 4', stream: 'https://assets.biblebarnyard.com/series/A/A46BBibleStories_s.mp4', download: 'https://assets.biblebarnyard.com/series/A/A46BBibleStories_d.mp4' }
                ]
            },
            'WhyWeHurt':{
                emoji: '💔',
                episodes: 'Episodes 93-96',
                bibleBooks: 'Proverbs',
                videos: [
                    { id: 'whywehurt1', title: 'Why We Hurt 1 of 4', stream: 'https://assets.biblebarnyard.com/series/A/A47AWhyWeHurt_s.mp4', download: 'https://assets.biblebarnyard.com/series/A/A47AWhyWeHurt_d.mp4' },
                    { id: 'whywehurt2', title: 'Why We Hurt 2 of 4', stream: 'https://assets.biblebarnyard.com/series/A/A47BWhyWeHurt_s.mp4', download: 'https://assets.biblebarnyard.com/series/A/A47BWhyWeHurt_d.mp4' },
                    { id: 'whywehurt3', title: 'Why We Hurt 3 of 4', stream: 'https://assets.biblebarnyard.com/series/A/A48AWhyWeHurt_s.mp4', download: 'https://assets.biblebarnyard.com/series/A/A48AWhyWeHurt_d.mp4' },
                    { id: 'whywehurt4', title: 'Why We Hurt 4 of 4', stream: 'https://assets.biblebarnyard.com/series/A/A48BWhyWeHurt_s.mp4', download: 'https://assets.biblebarnyard.com/series/A/A48BWhyWeHurt_d.mp4' }
                ]
            },
            'Consequences':{
                emoji: '⚖️',
                episodes: 'Episodes 97-100',
                bibleBooks: 'Proverbs',
                videos: [
                    { id: 'consequences1', title: 'Consequences 1 of 4', stream: 'https://assets.biblebarnyard.com/series/A/A49AConsequences_s.mp4', download: 'https://assets.biblebarnyard.com/series/A/A49AConsequences_d.mp4' },
                    { id: 'consequences2', title: 'Consequences 2 of 4', stream: 'https://assets.biblebarnyard.com/series/A/A49BConsequences_s.mp4', download: 'https://assets.biblebarnyard.com/series/A/A49BConsequences_d.mp4' },
                    { id: 'consequences3', title: 'Consequences 3 of 4', stream: 'https://assets.biblebarnyard.com/series/A/A50AConsequences_s.mp4', download: 'https://assets.biblebarnyard.com/series/A/A50AConsequences_d.mp4' },
                    { id: 'consequences4', title: 'Consequences 4 of 4', stream: 'https://assets.biblebarnyard.com/series/A/A50BConsequences_s.mp4', download: 'https://assets.biblebarnyard.com/series/A/A50BConsequences_d.mp4' }
                ]
            },
            'Sin':{
                emoji: '⚠️',
                episodes: 'Episodes 101-104',
                bibleBooks: 'Proverbs',
                videos: [
                    { id: 'sin1', title: 'Sin 1 of 4', stream: 'https://assets.biblebarnyard.com/series/A/A51ASin_s.mp4', download: 'https://assets.biblebarnyard.com/series/A/A51ASin_d.mp4' },
                    { id: 'sin2', title: 'Sin 2 of 4', stream: 'https://assets.biblebarnyard.com/series/A/A51BSin_s.mp4', download: 'https://assets.biblebarnyard.com/series/A/A51BSin_d.mp4' },
                    { id: 'sin3', title: 'Sin 3 of 4', stream: 'https://assets.biblebarnyard.com/series/A/A52ASin_s.mp4', download: 'https://assets.biblebarnyard.com/series/A/A52ASin_d.mp4' },
                    { id: 'sin4', title: 'Sin 4 of 4', stream: 'https://assets.biblebarnyard.com/series/A/A52BSin_s.mp4', download: 'https://assets.biblebarnyard.com/series/A/A52BSin_d.mp4' }
                ]
            },  
            'Handoff':{
                emoji: '🏃‍♂️',
                episodes: 'Handoff',
                bibleBooks: '',
                videos: [
                    { id: 'handoff1', title: 'Handoff', stream: 'https://assets.biblebarnyard.com/series/A/53.mp4', download: 'https://assets.biblebarnyard.com/series/A/53.mp4' }
                                    ]
            }, 
            

                }
            }
        }
    },
    'Bible Boardwalk': {
        emoji: '🎢',
        seasons: {
            'Season 2 Bible Boardwalk': {
                emoji: '🎢',
                // gridLayout defines how categories are arranged in columns.
                // Each inner array is one column; values are category keys.
                gridLayout: [
                    ['Worry', 'Fear', 'Obeying','Faithfulness'],
                    ['NotAfraid', 'SelfControl', 'Prejudice', 'Sin'],
                    ['Honesty', 'Sacrifice', 'Angels'],
                ],
                categories: {
                    'Worry': {
                        emoji: '😰',
                        episodes: 'Episodes 1-4',
                        bibleBooks: 'Ecclesiastes',
                        videos: [
                            { id: 'worry1', title: 'Worry 1 of 4', stream: 'https://assets.biblebarnyard.com/series/B/B01Worry_s.mp4', download: 'https://assets.biblebarnyard.com/series/B/B01Worry_d.mp4' },
                            { id: 'worry2', title: 'Worry 2 of 4', stream: 'https://assets.biblebarnyard.com/series/B/B02Worry_s.mp4', download: 'https://assets.biblebarnyard.com/series/B/B01Worry_d.mp4' },
                            { id: 'worry3', title: 'Worry 3 of 4', stream: 'https://assets.biblebarnyard.com/series/B/B03Worry_s.mp4', download: 'https://assets.biblebarnyard.com/series/B/B02Worry_d.mp4' },
                            { id: 'worry4', title: 'Worry 4 of 4', stream: 'https://assets.biblebarnyard.com/series/B/B04Worry_s.mp4', download: 'https://assets.biblebarnyard.com/series/B/B02Worry_d.mp4' }
                        ]
                    },
                    'Fear': {
                        emoji: '😨',
                        episodes: 'Episodes 5-6',
                        bibleBooks: 'Ecclesiastes',
                        videos: [
                            { id: 'fear1', title: 'Fear 1 of 4', stream: 'https://assets.biblebarnyard.com/series/B/B05Fear_s.mp4', download: 'https://assets.biblebarnyard.com/series/B/B05Fear_d.mp4' },
                            { id: 'fear2', title: 'Fear 2 of 4', stream: 'https://assets.biblebarnyard.com/series/B/B06Fear_s.mp4', download: 'https://assets.biblebarnyard.com/series/B/B06Fear_d.mp4' },
                       ]
                    },
                    'Obeying': {
                        emoji: '🫡',
                        episodes: 'Episodes 7-10',
                        bibleBooks: 'Ecclesiastes, Song of Solomon',
                        videos: [
                            { id: 'obeying1', title: 'Obeying 1 of 4', stream: 'https://assets.biblebarnyard.com/series/B/B07Obeying_s.mp4', download: 'https://assets.biblebarnyard.com/series/B/B07Obeying_d.mp4' },
                            { id: 'obeying2', title: 'Obeying 2 of 4', stream: 'https://assets.biblebarnyard.com/series/B/B08Obeying_s.mp4', download: 'https://assets.biblebarnyard.com/series/B/B08Obeying_d.mp4' },
                            { id: 'obeying3', title: 'Obeying 3 of 4', stream: 'https://assets.biblebarnyard.com/series/B/B09Obeying_s.mp4', download: 'https://assets.biblebarnyard.com/series/B/B09Obeying_d.mp4' },
                            { id: 'obeying4', title: 'Obeying 4 of 4', stream: 'https://assets.biblebarnyard.com/series/B/B10Obeying_s.mp4', download: 'https://assets.biblebarnyard.com/series/B/B10Obeying_d.mp4' }
                        ]
                    },
                    'Faithfulness': {
                        emoji: '🙏',
                        episodes: 'Episodes 11-14',
                        bibleBooks: 'Song of Solomon, Isaiah',
                        videos: [
                            { id: 'faithfulness1', title: 'Faithfulness 1 of 4', stream: 'https://assets.biblebarnyard.com/series/B/B11Faithfulness_s.mp4', download: 'https://assets.biblebarnyard.com/series/B/B11Faithfulness_d.mp4' },
                            { id: 'faithfulness2', title: 'Faithfulness 2 of 4', stream: 'https://assets.biblebarnyard.com/series/B/B12Faithfulness_s.mp4', download: 'https://assets.biblebarnyard.com/series/B/B12Faithfulness_d.mp4' },
                            { id: 'faithfulness3', title: 'Faithfulness 3 of 4', stream: 'https://assets.biblebarnyard.com/series/B/B13Faithfulness_s.mp4', download: 'https://assets.biblebarnyard.com/series/B/B13Faithfulness_d.mp4' },
                            { id: 'faithfulness4', title: 'Faithfulness 4 of 4', stream: 'https://assets.biblebarnyard.com/series/B/B14Faithfulness_s.mp4', download: 'https://assets.biblebarnyard.com/series/B/B14Faithfulness_d.mp4' }
                        ]
                    },
                    'NotAfraid': {
                        emoji: '😎',
                        episodes: 'Episodes 15-18', 
                        bibleBooks: 'Isaiah, Jeremiah',
                        videos: [
                            { id: 'notafraid1', title: 'Not Afraid 1 of 4', stream: 'https://assets.biblebarnyard.com/series/B/B15NotAfrai_s.mp4', download: 'https://assets.biblebarnyard.com/series/B/B15NotAfrai_d.mp4' },
                            { id: 'notafraid2', title: 'Not Afraid 2 of 4', stream: 'https://assets.biblebarnyard.com/series/B/B16NotAfraid_s.mp4', download: 'https://assets.biblebarnyard.com/series/B/B16NotAfraid_d.mp4' },
                            { id: 'notafraid3', title: 'Not Afraid 3 of 4', stream: 'https://assets.biblebarnyard.com/series/B/B17NotAfraid_s.mp4', download: 'https://assets.biblebarnyard.com/series/B/B17NotAfraid_d.mp4' },
                            { id: 'notafraid4', title: 'Not Afraid 4 of 4', stream: 'https://assets.biblebarnyard.com/series/B/B18NotAfraid_s.mp4', download: 'https://assets.biblebarnyard.com/series/B/B18NotAfraid_d.mp4' }
                        ]
                    },
                    'SelfControl': {
                        emoji: '💪',
                        episodes: 'Episodes 19-22',
                        bibleBooks: 'Jeremiah, Lamentations',
                        videos: [
                            { id: 'selfcontrol1', title: 'Self Control 1 of 4', stream: 'https://assets.biblebarnyard.com/series/B/B19SelfControl_s.mp4', download: 'https://assets.biblebarnyard.com/series/B/B19SelfControl_d.mp4' },
                            { id: 'selfcontrol2', title: 'Self Control 2 of 4', stream: 'https://assets.biblebarnyard.com/series/B/B20SelfControl_s.mp4', download: 'https://assets.biblebarnyard.com/series/B/B20SelfControl_d.mp4' },
                            { id: 'selfcontrol3', title: 'Self Control 3 of 4', stream: 'https://assets.biblebarnyard.com/series/B/B21SelfControl_s.mp4', download: 'https://assets.biblebarnyard.com/series/B/B21SelfControl_d.mp4' },
                            { id: 'selfcontrol4', title: 'Self Control 4 of 4', stream: 'https://assets.biblebarnyard.com/series/B/B22SelfControl_s.mp4', download: 'https://assets.biblebarnyard.com/series/B/B22SelfControl_d.mp4' }
                        ]
                    },
                    'Prejudice': {
                        emoji: '❤️🤝😊',
                        episodes: 'Episodes 23-26',  
                        bibleBooks: ' Lamentations',    
                        videos: [
                            { id: 'prejudice1', title: 'Prejudice 1 of 4', stream: 'https://assets.biblebarnyard.com/series/B/B23Prejudice_s.mp4', download: 'https://assets.biblebarnyard.com/series/B/B23Prejudice_d.mp4' },
                            { id: 'prejudice2', title: 'Prejudice 2 of 4', stream: 'https://assets.biblebarnyard.com/series/B/B24Prejudice_s.mp4', download: 'https://assets.biblebarnyard.com/series/B/B24Prejudice_d.mp4' },
                            { id: 'prejudice3', title: 'Prejudice 3 of 4', stream: 'https://assets.biblebarnyard.com/series/B/B25Prejudice_s.mp4', download: 'https://assets.biblebarnyard.com/series/B/B25Prejudice_d.mp4' },
                            { id: 'prejudice4', title: 'Prejudice 4 of 4', stream: 'https://assets.biblebarnyard.com/series/B/B26Prejudice_s.mp4', download: 'https://assets.biblebarnyard.com/series/B/B26Prejudice_d.mp4' }
                        ]
                    } ,
                    'Sin': {
                        emoji: '⚠️',
                        episodes: 'Episodes 27-30',
                        bibleBooks: 'Lamentations, Ezekiel',
                        videos: [
                            { id: 'sin1', title: 'Sin 1 of 4', stream: 'https://assets.biblebarnyard.com/series/B/B27Sin_s.mp4', download: 'https://assets.biblebarnyard.com/series/B/B27Sin_d.mp4' },
                            { id: 'sin2', title: 'Sin 2 of 4', stream: 'https://assets.biblebarnyard.com/series/B/B28Sin_s.mp4', download: 'https://assets.biblebarnyard.com/series/B/B28Sin_d.mp4' },
                            { id: 'sin3', title: 'Sin 3 of 4', stream: 'https://assets.biblebarnyard.com/series/B/B29Sin_s.mp4', download: 'https://assets.biblebarnyard.com/series/B/B29Sin_d.mp4' },
                            { id: 'sin4', title: 'Sin 4 of 4', stream: 'https://assets.biblebarnyard.com/series/B/B30Sin_s.mp4', download: 'https://assets.biblebarnyard.com/series/B/B30Sin_d.mp4' }
                        ]
                    } ,
                    'Honesty': {
                        emoji: '🤥',
                        episodes: 'Episodes 31-34',
                        bibleBooks: 'Ezekiel, Daniel',
                        videos: [
                            { id: 'honesty1', title: 'Honesty 1 of 4', stream: 'https://assets.biblebarnyard.com/series/B/B31Honesty_s.mp4', download: 'https://assets.biblebarnyard.com/series/B/B31Honesty_d.mp4' },
                            { id: 'honesty2', title: 'Honesty 2 of 4', stream: 'https://assets.biblebarnyard.com/series/B/B32Honesty_s.mp4', download: 'https://assets.biblebarnyard.com/series/B/B32Honesty_d.mp4' },
                            { id: 'honesty3', title: 'Honesty 3 of 4', stream: 'https://assets.biblebarnyard.com/series/B/B33Honesty_s.mp4', download: 'https://assets.biblebarnyard.com/series/B/B33Honesty_d.mp4' },   
                            { id: 'honesty4', title: 'Honesty 4 of 4', stream: 'https://assets.biblebarnyard.com/series/B/B34Honesty_s.mp4', download: 'https://assets.biblebarnyard.com/series/B/B34Honesty_d.mp4' }
                        ]
                    },
                    'Sacrifice': {
                        emoji: '🩸',
                        episodes: 'Episodes 35-38',
                        bibleBooks: 'Daniel',
                        videos: [
                            { id: 'sacrifice1', title: 'Sacrifice 1 of 4', stream: 'https://assets.biblebarnyard.com/series/B/B35Sacrifice_s.mp4', download: 'https://assets.biblebarnyard.com/series/B/B35Sacrifice_d.mp4' },
                            { id: 'sacrifice2', title: 'Sacrifice 2 of 4', stream: 'https://assets.biblebarnyard.com/series/B/B36Sacrifice_s.mp4', download: 'https://assets.biblebarnyard.com/series/B/B36Sacrifice_d.mp4' },
                            { id: 'sacrifice3', title: 'Sacrifice 3 of 4', stream: 'https://assets.biblebarnyard.com/series/B/B37Sacrifice_s.mp4', download: 'https://assets.biblebarnyard.com/series/B/B37Sacrifice_d.mp4' },
                            { id: 'sacrifice4', title: 'Sacrifice 4 of 4', stream: 'https://assets.biblebarnyard.com/series/B/B38Sacrifice_s.mp4', download: 'https://assets.biblebarnyard.com/series/B/B38Sacrifice_d.mp4' }
                        ]
                    },
                    'Angels': {
                        emoji: '😇',
                        episodes: 'Episodes 39-42',
                        bibleBooks: 'Hosea',
                        videos: [
                            { id: 'angels1', title: 'Angels 1 of 4', stream: 'https://assets.biblebarnyard.com/series/B/B39Angels_s.mp4', download: 'https://assets.biblebarnyard.com/series/B/B39Angels_d.mp4' },
                            // { id: 'angels2', title: 'Angels 2 of 4', stream: 'https://assets.biblebarnyard.com/series/B/B40Angels_s.mp4', download: 'https://assets.biblebarnyard.com/series/B/B40Angels_d.mp4' },
                            // { id: 'angels3', title: 'Angels 3 of 4', stream: 'https://assets.biblebarnyard.com/series/B/B41Angels_s.mp4', download: 'https://assets.biblebarnyard.com/series/B/B41Angels_d.mp4' },
                            // { id: 'angels4', title: 'Angels 4 of 4', stream: 'https://assets.biblebarnyard.com/series/B/B42Angels_s.mp4', download: 'https://assets.biblebarnyard.com/series/B/B42Angels_d.mp4' }
                        ]
                    }
                }
            }
        }
        
    },
    'Bible Backyard': {
        emoji: '🏡',
        categories: {
            'Episodes': {
                emoji: '🎬',
                episodes: 'Episodes 1',
                videos: [
                    { id: 'backyard1', title: 'Episode 1 - The Big Boat Show', stream: 'https://assets.biblebarnyard.com/series/Back/A_01_s.mp4', download: 'https://assets.biblebarnyard.com/series/Back/A_01_d.mp4' },
                    // { id: 'backyard2', title: 'Episode 2', stream: 'https://assets.biblebarnyard.com/series/Back/A_02_s.mp4', download: 'https://assets.biblebarnyard.com/series/Back/A_02_d.mp4' },
                    // { id: 'backyard3', title: 'Episode 3', stream: 'https://assets.biblebarnyard.com/series/Back/A_03_s.mp4', download: 'https://assets.biblebarnyard.com/series/Back/A_03_d.mp4' },
                    // { id: 'backyard4', title: 'Episode 4', stream: 'https://assets.biblebarnyard.com/series/Back/A_04_s.mp4', download: 'https://assets.biblebarnyard.com/series/Back/A_04_d.mp4' },
                    // { id: 'backyard5', title: 'Episode 5', stream: 'https://assets.biblebarnyard.com/series/Back/A_05_s.mp4', download: 'https://assets.biblebarnyard.com/series/Back/A_05_d.mp4' },
                    // { id: 'backyard6', title: 'Episode 6', stream: 'https://assets.biblebarnyard.com/series/Back/A_06_s.mp4', download: 'https://assets.biblebarnyard.com/series/Back/A_06_d.mp4' },
                    // { id: 'backyard7', title: 'Episode 7', stream: 'https://assets.biblebarnyard.com/series/Back/A_07_s.mp4', download: 'https://assets.biblebarnyard.com/series/Back/A_07_d.mp4' },
                    // { id: 'backyard8', title: 'Episode 8', stream: 'https://assets.biblebarnyard.com/series/Back/A_08_s.mp4', download: 'https://assets.biblebarnyard.com/series/Back/A_08_d.mp4' },
                    // { id: 'backyard9', title: 'Episode 9', stream: 'https://assets.biblebarnyard.com/series/Back/A_09_s.mp4', download: 'https://assets.biblebarnyard.com/series/Back/A_09_d.mp4' },
                    // { id: 'backyard10', title: 'Episode 10', stream: 'https://assets.biblebarnyard.com/series/Back/A_10_s.mp4', download: 'https://assets.biblebarnyard.com/series/Back/A_10_d.mp4' },
                    // { id: 'backyard11', title: 'Episode 11', stream: 'https://assets.biblebarnyard.com/series/Back/A_11_s.mp4', download: 'https://assets.biblebarnyard.com/series/Back/A_11_d.mp4' },
                    // { id: 'backyard12', title: 'Episode 12', stream: 'https://assets.biblebarnyard.com/series/Back/A_12_s.mp4', download: 'https://assets.biblebarnyard.com/series/Back/A_12_d.mp4' },
                    // { id: 'backyard13', title: 'Episode 13', stream: 'https://assets.biblebarnyard.com/series/Back/A_13_s.mp4', download: 'https://assets.biblebarnyard.com/series/Back/A_13_d.mp4' },
                    // { id: 'backyard14', title: 'Episode 14', stream: 'https://assets.biblebarnyard.com/series/Back/A_14_s.mp4', download: 'https://assets.biblebarnyard.com/series/Back/A_14_d.mp4' },
                    // { id: 'backyard15', title: 'Episode 15', stream: 'https://assets.biblebarnyard.com/series/Back/A_15_s.mp4', download: 'https://assets.biblebarnyard.com/series/Back/A_15_d.mp4' },
                    // { id: 'backyard16', title: 'Episode 16', stream: 'https://assets.biblebarnyard.com/series/Back/A_16_s.mp4', download: 'https://assets.biblebarnyard.com/series/Back/A_16_d.mp4' },
                    // { id: 'backyard17', title: 'Episode 17', stream: 'https://assets.biblebarnyard.com/series/Back/A_17_s.mp4', download: 'https://assets.biblebarnyard.com/series/Back/A_17_d.mp4' },
                    // { id: 'backyard18', title: 'Episode 18', stream: 'https://assets.biblebarnyard.com/series/Back/A_18_s.mp4', download: 'https://assets.biblebarnyard.com/series/Back/A_18_d.mp4' },
                    // { id: 'backyard19', title: 'Episode 19', stream: 'https://assets.biblebarnyard.com/series/Back/A_19_s.mp4', download: 'https://assets.biblebarnyard.com/series/Back/A_19_d.mp4' },
                    // { id: 'backyard20', title: 'Episode 20', stream: 'https://assets.biblebarnyard.com/series/Back/A_20_s.mp4', download: 'https://assets.biblebarnyard.com/series/Back/A_20_d.mp4' },
                    // { id: 'backyard21', title: 'Episode 21', stream: 'https://assets.biblebarnyard.com/series/Back/A_21_s.mp4', download: 'https://assets.biblebarnyard.com/series/Back/A_21_d.mp4' },
                    // { id: 'backyard22', title: 'Episode 22', stream: 'https://assets.biblebarnyard.com/series/Back/A_22_s.mp4', download: 'https://assets.biblebarnyard.com/series/Back/A_22_d.mp4' },
                    // { id: 'backyard23', title: 'Episode 23', stream: 'https://assets.biblebarnyard.com/series/Back/A_23_s.mp4', download: 'https://assets.biblebarnyard.com/series/Back/A_23_d.mp4' },
                    // { id: 'backyard24', title: 'Episode 24', stream: 'https://assets.biblebarnyard.com/series/Back/A_24_s.mp4', download: 'https://assets.biblebarnyard.com/series/Back/A_24_d.mp4' },
                    // { id: 'backyard25', title: 'Episode 25', stream: 'https://assets.biblebarnyard.com/series/Back/A_25_s.mp4', download: 'https://assets.biblebarnyard.com/series/Back/A_25_d.mp4' },
                    // { id: 'backyard26', title: 'Episode 26', stream: 'https://assets.biblebarnyard.com/series/Back/A_26_s.mp4', download: 'https://assets.biblebarnyard.com/series/Back/A_26_d.mp4' }
                ]
            }
        }
    },
    'Specials': {
        emoji: '✨',
        categories: {
            'Mini Series': {
                emoji: '🎬',
                subcategories: {
                    'Hollow Weenie': {
                        emoji: '🎃',
                        videos: [
                            { id: 'hollow1', title: 'Hollow Weenie Act 1', stream: 'https://assets.biblebarnyard.com/series/HollowWeenie/Act1_s.mp4', download: 'https://assets.biblebarnyard.com/series/HollowWeenie/Act1_d.mp4' },
                            { id: 'hollow2', title: 'Hollow Weenie Act 2', stream: 'https://assets.biblebarnyard.com/series/HollowWeenie/Act2_s.mp4', download: 'https://assets.biblebarnyard.com/series/HollowWeenie/Act2_d.mp4' },
                            { id: 'hollow3', title: 'Hollow Weenie Act 3', stream: 'https://assets.biblebarnyard.com/series/HollowWeenie/Act3_s.mp4', download: 'https://assets.biblebarnyard.com/series/HollowWeenie/Act3_d.mp4' },
                            { id: 'hollow4', title: 'Hollow Weenie Act 4', stream: 'https://assets.biblebarnyard.com/series/HollowWeenie/Act4_s.mp4', download: 'https://assets.biblebarnyard.com/series/HollowWeenie/Act4_d.mp4' }
                        ]
                    },                
                    'Christmas Specials': {
                        emoji: '🎄',
                        videos: [
                            { id: 'christmas', title: 'Christmas Special 1', stream: 'https://assets.biblebarnyard.com/series/Christmas/BB_Christmas_1_s.mp4', download: 'https://assets.biblebarnyard.com/series/Christmas/BB_Christmas_1_d.mp4' },
                            // { id: 'christmas', title: 'Place Holder', stream: 'https://assets.biblebarnyard.com/series/Christmas/BB_Christmas_1_s.mp4', download: 'https://assets.biblebarnyard.com/series/Christmas/BB_Christmas_1_d.mp4' }
                            // Add more Christmas specials here as needed
                        ]
                    }
                }
            }
        }
    },
    'Misfit Grotto': {
        emoji: '✨',
        image: '/images/MisfitGrotto.png',
        description: 'Spend time at the Misfit Grotto with your family to enjoy completely for free, with no ads.',
        url: 'https://misfitgrotto.com'
    }
};

// Generate video map for quick lookups
function generateVideoMap() {
    const map = {};
    
    for (const tabName in videosData) {
        const tab = videosData[tabName];
        
        // Handle Bible Barnyard tab with seasons
        if (tab.seasons) {
            for (const seasonName in tab.seasons) {
                const season = tab.seasons[seasonName];
                const categories = season.categories;
                
                for (const category in categories) {
                    const cat = categories[category];

                    // Handle regular categories with videos
                    if (cat.videos) {
                        cat.videos.forEach(video => {
                            map[video.id] = video.stream;
                        });
                    }

                    // Handle categories with subcategories
                    if (cat.subcategories) {
                        for (const subcat in cat.subcategories) {
                            cat.subcategories[subcat].videos.forEach(video => {
                                map[video.id] = video.stream;
                            });
                        }
                    }
                }
            }
        }
        
        // Handle Specials tab with direct categories
        if (tab.categories) {
            const categories = tab.categories;
            for (const category in categories) {
                const cat = categories[category];

                // Handle regular categories with videos
                if (cat.videos) {
                    cat.videos.forEach(video => {
                        map[video.id] = video.stream;
                    });
                }

                // Handle categories with subcategories
                if (cat.subcategories) {
                    for (const subcat in cat.subcategories) {
                        cat.subcategories[subcat].videos.forEach(video => {
                            map[video.id] = video.stream;
                        });
                    }
                }
            }
        }
    }
    return map;
}

// Build the HTML structure
function buildVideoInterface() {
    const clustersContainer = document.querySelector('.clusters');
    if (!clustersContainer) return;

    clustersContainer.innerHTML = '';

    for (const seasonName in videosData) {
        const season = videosData[seasonName];

        const clusterDiv = document.createElement('div');
        clusterDiv.className = 'cluster';

        const seasonHeader = document.createElement('h3');
        seasonHeader.textContent = `${season.emoji} ${seasonName}`;
        clusterDiv.appendChild(seasonHeader);

        const subclustersDiv = document.createElement('div');
        subclustersDiv.className = 'subclusters';

        for (const categoryName in season.categories) {
            const category = season.categories[categoryName];

            const subclusterDiv = document.createElement('div');
            subclusterDiv.className = 'subcluster';

            // Handle categories with subcategories (like Joy & Parents)
            if (category.subcategories) {
                for (const subcatName in category.subcategories) {
                    const subcat = category.subcategories[subcatName];

                    const subcatHeader = document.createElement('h4');
                    subcatHeader.textContent = `${subcat.emoji} ${subcatName}`;
                    subclusterDiv.appendChild(subcatHeader);

                    subcat.videos.forEach((video, i) => {
                        subclusterDiv.appendChild(createVideoBlock(video, i));
                    });
                }
            }
            // Handle regular categories with videos
            else if (category.videos) {
                const categoryHeader = document.createElement('h4');
                categoryHeader.textContent = `${category.emoji} ${categoryName}`;
                subclusterDiv.appendChild(categoryHeader);

                category.videos.forEach((video, i) => {
                    subclusterDiv.appendChild(createVideoBlock(video, i));
                });
            }

            subclustersDiv.appendChild(subclusterDiv);
        }

        clusterDiv.appendChild(subclustersDiv);
        clustersContainer.appendChild(clusterDiv);
    }
}

// Track row index per subcluster for alternating colors
let _rowIndex = 0;

// Helper function to create a video block
function createVideoBlock(video, rowIndex) {
    const videoBlock = document.createElement('div');
    videoBlock.className = 'video-block' + (rowIndex % 2 === 1 ? ' video-block-alt' : '');

    const videoTitle = document.createElement('div');
    videoTitle.className = 'video-title';
    videoTitle.textContent = video.title;

    const videoLinks = document.createElement('div');
    videoLinks.className = 'video-links';

    const playLink = document.createElement('a');
    playLink.href = '#';
    playLink.setAttribute('data-video', video.id);
    playLink.title = 'Play';

    const playImg = document.createElement('img');
    playImg.src = '/images/play.png';
    playImg.alt = 'Play';
    playImg.className = 'icon-btn';
    playLink.appendChild(playImg);

    const downloadLink = document.createElement('a');
    downloadLink.href = video.download;
    downloadLink.setAttribute('download', '');
    downloadLink.title = 'Download';

    const downloadImg = document.createElement('img');
    downloadImg.src = '/images/download.png';
    downloadImg.alt = 'Download';
    downloadImg.className = 'icon-btn';
    downloadLink.appendChild(downloadImg);

    videoLinks.appendChild(playLink);
    videoLinks.appendChild(downloadLink);

    videoBlock.appendChild(videoTitle);
    videoBlock.appendChild(videoLinks);

    return videoBlock;
}