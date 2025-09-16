export const moodData = [
  { date: '2024-07-01', mood: 'Happy', value: 8 },
  { date: '2024-07-02', mood: 'Calm', value: 7 },
  { date: '2024-07-03', mood: 'Anxious', value: 4 },
  { date: '2024-07-04', mood: 'Happy', value: 9 },
  { date: '2024-07-05', mood: 'Sad', value: 3 },
  { date: '2024-07-06', mood: 'Calm', value: 6 },
  { date: '2024-07-07', mood: 'Anxious', value: 5 },
];

export const engagementData = [
    { date: 'Jan', "Games Played": 20, "Time Spent (min)": 120 },
    { date: 'Feb', "Games Played": 25, "Time Spent (min)": 150 },
    { date: 'Mar', "Games Played": 30, "Time Spent (min)": 180 },
    { date: 'Apr', "Games Played": 28, "Time Spent (min)": 160 },
    { date: 'May', "Games Played": 35, "Time Spent (min)": 200 },
    { date: 'Jun', "Games Played": 40, "Time Spent (min)": 240 },
];

export const gamePerformanceData = [
  { game: "Memory", score: 8500 },
  { game: "Reaction", score: 9200 },
  { game: "Survey", score: 7800 },
];

export const mockAssistantContext = {
    moodData: [
        { date: '2024-07-20', mood: 'anxious' },
        { date: '2024-07-21', mood: 'tired' },
        { date: '2024-07-22', mood: 'okay' },
    ],
    gamePerformanceData: [
        { gameName: 'Reaction Time', score: 350, date: '2024-07-20' },
        { gameName: 'Reaction Time', score: 450, date: '2024-07-21' },
        { gameName: 'Reaction Time', score: 600, date: '2024-07-22' },
    ]
}
