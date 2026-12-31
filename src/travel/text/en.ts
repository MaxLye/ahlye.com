// 同行账介绍页的文字（英文）。三种语言的档案要一起改，项目的数量要一样
import type { TravelText } from './zh-cn.ts'

const text: TravelText = {
  name: 'Easy Travel',
  slogan: 'Travel together, keep the bills clear',
  description:
    'Easy Travel splits the bills for people who travel together. See who paid, who shares each cost and who owes whom. Works with foreign currencies, children and older relatives, and without internet.',
  menu: {
    guide: 'User guide',
    articles: 'How to split',
    openSource: 'Host it yourself',
    open: 'Open Easy Travel',
    about: 'About Easy Travel',
    privacy: 'Privacy',
    terms: 'Terms',
  },
  top: {
    lead: 'See who paid, who shares each cost and who owes whom at any time. No more sorting through a pile of receipts after the trip.',
    start: 'Start for free',
    how: 'See how it works',
    picture: 'The Expenses page in Easy Travel: you get back RM 222, with each day’s expenses below',
  },
  steps: {
    title: 'Ready in two minutes, before you leave',
    list: [
      {
        title: 'Start a trip and invite everyone',
        text: 'Enter a name and an end date, then share the link or QR code with your friends.',
        picture: 'invite',
      },
      {
        title: 'Whoever pays adds it',
        text: 'Enter the amount and tick who shares it. Split it evenly, by shares, or by what each person really spent.',
        picture: 'add',
      },
      {
        title: 'Pay as shown, and you’re done',
        text: 'It works out the fewest payments. Press “Paid” after you pay, and everyone can see it.',
        picture: 'settle',
      },
    ],
  },
  example: {
    title: 'Nine payments become two',
    text: 'Four friends travel together. Ann pays for the guesthouse, Ben for dinner and Mia for the van. Paying back each bill separately takes nine payments. Add them up first, and it takes two.',
    columns: {
      person: 'Who',
      paid: 'Paid',
      share: 'Share',
      difference: 'Difference',
    },
    people: ['Ann', 'Ben', 'Mia', 'Zack'],
    money: 'RM',
    paid: [480, 120, 200, 0],
    getBack: 'gets back',
    stillOwes: 'owes',
    even: 'even',
    paysTo: 'pays',
    more: 'See the full example',
  },
  features: {
    title: 'Made for what really happens on a trip',
    list: [
      {
        title: 'Every country has its own money',
        text: 'Each expense keeps its original amount and is also converted to the currency you settle in. Today’s rate is filled in for you, and you can change it to the rate you really got.',
      },
      {
        title: 'Children and older relatives without a phone',
        text: 'Add them as managed members. They count in every split, and the person looking after them pays their share. If they sign up later, their old expenses can move to them.',
      },
      {
        title: 'No internet on the plane or in the mountains',
        text: 'Keep adding expenses. They are saved on your phone and sent when you are back online.',
      },
      {
        title: '“I never changed that”',
        text: 'Every addition, edit and deletion is recorded, with what it was before and after. No one can remove the record.',
      },
      {
        title: 'Lost receipts',
        text: 'Each expense can hold up to ten receipt photos, so everyone can look them up later.',
      },
      {
        title: 'Finding each other',
        text: 'You decide whether to share your location, and for how long. It stops when the time is up, and your route is never kept.',
      },
    ],
  },
  questions: {
    title: 'Common questions',
    list: [
      {
        question: 'Do I need to download an app?',
        answer:
          'No. It opens in the browser on your phone or computer. You can also add it to your home screen and open it like any other app.',
      },
      {
        question: 'Does it cost anything?',
        answer: 'It is free to use. If you see small ads on its pages, they pay for the servers.',
      },
      {
        question: 'Does Easy Travel move money for us?',
        answer:
          'No. It only tells you who should pay whom, and how much. Pay by bank, e-wallet or cash, then come back and record it.',
      },
      {
        question: 'Can other people see our expenses?',
        answer:
          'Other users need an invitation to your trip before they can see it. The privacy page explains who can see what.',
      },
      {
        question: 'Can I host it myself?',
        answer:
          'Yes. The code is on GitHub, and Docker runs it on your own computer, NAS or cloud server. See “Host it yourself”.',
      },
    ],
  },
  // 「自己架设」那一页，和介绍页上讲它的那一段。内容在 travel/open-source 资料夹
  openSource: {
    title: 'Host Easy Travel yourself',
    description:
      'Easy Travel is open source. Run it for free on your own computer, NAS or cloud server, with no ads and your data in your own hands.',
    introTitle: 'Keep your data in your own hands',
    introText:
      'Easy Travel is open source, so you can run it for free on your own machine. There are no ads, you choose the currencies and how long things are kept, and installing with Docker takes a few minutes.',
    more: 'See how to host it',
    github: 'View the code on GitHub',
  },
  guide: {
    title: 'Easy Travel user guide',
    lead: 'Follow the numbers on the pictures. You don’t need to read it all.',
    contents: 'Contents',
  },
  articles: {
    title: 'How to split the bills',
    lead: 'Not sure how to split? Read these three first. A few minutes before the trip saves an argument after it.',
    others: 'More articles',
    list: {
      'split-bills': {
        title: 'The easiest way to split bills on a group trip',
        description:
          'Agree on the rules, write it down on the spot, and add it up at the end. An example with four friends turns nine payments into two.',
      },
      currency: {
        title: 'Foreign money and exchange rates: how to split fairly',
        description:
          'Cash, card and the rate you see online are all different. How to pick one everyone accepts, and what to do with leftover cash.',
      },
      family: {
        title: 'Travelling with children and grandparents: who pays what?',
        description:
          'Per person, per family, or half a share for children? Three ways compared, with one dinner worked out.',
      },
    },
  },
  contact: 'Contact details are at the end of the privacy page in Easy Travel.',
}

export default text
