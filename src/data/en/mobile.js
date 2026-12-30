export default {
  hook: 'You build the apps people carry around in their pocket.',
  start: [
    ['Sketch the three main screens', 'Draw arrows between them so you can picture the flow before writing any code.'],
    ['Create the project and run it on your phone', 'Emulators are handy, but it feels different once it\'s in your hand.'],
    ['Choose the application ID', 'Give it some thought, since you can\'t change it once the app is in the store.'],
    ['Set up navigation', 'The screens can stay empty for now as long as you can move between them.'],
    ['Fill one screen with API data', 'Try it with the internet switched off too and see what happens.'],
    ['Send it to friends through internal testing', 'Leave some extra time, because signing an app for the first time will have you scratching your head.'],
  ],
  tips: [
    'Add crash reporting before anyone tries it, since people can rarely tell you why the app closed.',
    'Ask for the camera or location when the feature needs it. Ask at launch and people tend to say no.',
    'Keep a safe backup of your signing key, because updating the app gets hard if you lose it.',
  ],
  stages: [
    {
      title: 'Pick a lane',
      quest: 'Install all the tools you need and get an empty app running on your own phone.',
      topics: {
        'Native vs cross-platform': ['Native vs cross-platform', 'Kotlin and Swift are for native apps, while Flutter and React Native give you one codebase for both.'],
        'Bahasa jalurmu': ['The language you picked', 'Depending on your lane that\'s Kotlin, Swift, Dart or TypeScript, so go deep on that one.'],
        'Toolchain': ['Toolchain', 'Get used to Android Studio or Xcode, emulators, build variants and reading device logs.'],
        'Struktur proyek': ['Project structure', 'Know where the Manifest or Info.plist lives, and where permissions, the app ID and version numbers go.'],
        'Pedoman platform': ['Platform guidelines', 'Android follows Material Design and iOS follows the Human Interface Guidelines, and users can tell when you ignore them.'],
      },
    },
    {
      title: 'UI & navigation',
      quest: 'Build three screens with a long list, a detail view and a form, and keep the scrolling smooth.',
      topics: {
        'UI deklaratif': ['Declarative UI', 'Compose, SwiftUI, Flutter and React Native share one idea, which is that the UI follows the state.'],
        'Navigasi': ['Navigation', 'Handle stacks, tabs, the Android back button and links that open a specific screen.'],
        'Lifecycle': ['Lifecycle', 'Your app can be sent to the background, rotated or killed by the system at any time.'],
        'List performa tinggi': ['Fast lists', 'Only render what\'s on screen and shrink the images, so long lists don\'t stutter.'],
        'Aksesibilitas mobile': ['Mobile accessibility', 'Try TalkBack or VoiceOver, turn up the system font, and make buttons at least 48dp or 44pt.'],
      },
    },
    {
      title: 'Data & network',
      desc: 'People will open your app in lifts, basements and trains, so expect bad signal.',
      quest: 'Switch on airplane mode while using the app and make sure nothing the user typed goes missing.',
      topics: {
        'Konsumsi API': ['Calling APIs', 'Besides parsing JSON, plan for timeouts, retries and an honest message when a request fails.'],
        'State management': ['State management', 'Put the logic in a ViewModel, Bloc or store so your UI code stays light.'],
        'Penyimpanan lokal': ['Local storage', 'Use key-value storage for settings, SQLite for data and Keychain or Keystore for tokens.'],
        'Offline & sinkronisasi': ['Offline & sync', 'Show saved data first, queue the changes, then think about what happens if two devices edit the same thing.'],
        'Push notification': ['Push notifications', 'It goes through FCM and APNs, and tapping a notification should open the right screen.'],
      },
    },
    {
      title: 'Quality',
      quest: 'Borrow an old budget phone, time how long the app takes to open, then find ways to speed it up.',
      topics: {
        'Testing': ['Testing', 'Write unit tests for logic and UI tests for the main flow, and still try it on a cheap phone.'],
        'Performa': ['Performance', 'Watch the startup time, dropped frames, memory leaks and the size of the app.'],
        'Keamanan mobile': ['Mobile security', 'APKs are easy to take apart, so keep secrets on the server and validate everything there too.'],
        'Crash reporting': ['Crash reporting', 'See which crash hits the most people and start there.'],
        'Baterai & background': ['Battery & background work', 'Android and iOS are both strict about background work, so learn WorkManager and its iOS counterpart.'],
      },
    },
    {
      title: 'Getting into the store',
      quest: 'Put one small app on internal testing or TestFlight so you know what the process is like.',
      topics: {
        'Signing & build rilis': ['Signing & release builds', 'You\'ll meet keystores, certificates and provisioning profiles, and all of them need to be kept safe.'],
        'Aturan store': ['Store rules', 'Read the rules on privacy, permissions and payments before you submit, since that\'s where many apps get rejected.'],
        'CI/CD mobile': ['Mobile CI/CD', 'Let a machine handle builds, version numbers and sending the app to testers.'],
        'Staged rollout': ['Staged rollouts', 'Release to a small share of users, keep an eye on crashes, then open it up to everyone.'],
        'Kompatibilitas mundur': ['Backward compatibility', 'Lots of people never update, so your API has to keep understanding older versions.'],
      },
    },
  ],
  ai: {
    give: ['Standard screens', 'Data models and JSON parsing', 'Porting logic between platforms'],
    keep: ['Offline behavior and lifecycle', 'Trying it on a real phone', 'Guarding the signing key and releases'],
  },
  boss: {
    title: 'A notes app for field workers',
    desc: 'They spend all day somewhere with no signal, and the data only goes up once they\'re back at the office.',
    req: [
      'Photos and location are saved while offline',
      'No duplicates after syncing',
      'Runs smoothly on a phone with little RAM',
      'Available on internal testing or TestFlight',
    ],
  },
}
