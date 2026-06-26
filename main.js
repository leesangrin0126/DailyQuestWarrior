// ================================
// 전역 변수 / 기본 데이터
// ================================
var questList = [];
var completedQuestList = [];
var missedQuestList = [];
var timelineList = [];
var isBattleRunning = false;
var storageKey = "dailyQuestWarriorData";

var player = {
  level: 1,
  exp: 0,
  name: ""
};

var streakDays = 0;
var lastSuccessDate = null;
var dailyRecords = {};
var completedCount = 0;
var defeatedMonsterCount = 0;
var totalDamage = 0;

var gameSettings = {
  animation: true,
  darkMode: false
};

var currentLanguage = "ko";
var resources = {
  ko: {
    translation: {
      siteTitle: "데일리퀘스트 워리어",
      siteSubtitle: "오늘의 퀘스트를 완수하고 사무라이를 성장시키세요.",
      battleIdle: "",
      navQuest: "퀘스트",
      navTimeline: "타임라인",
      navStats: "통계",
      navSettings: "설정",
      questAddButton: "+ 퀘스트 등록",
      showCompletedQuests: "완료한 퀘스트 보기",
      showActiveQuests: "진행 중인 퀘스트 보기",
      activeQuestTitle: "진행 중인 퀘스트",
      completedQuestTitle: "완료한 퀘스트",
      emptyActiveQuests: "아직 퀘스트가 없습니다. 계획을 세우고 퀘스트를 등록해주세요.",
      emptyCompletedQuests: "아직 완료한 퀘스트가 없습니다. 첫 퀘스트를 완료해 보세요.",
      questTitleLabel: "퀘스트 제목",
      questPlaceholder: "예: JavaScript 과제 복습",
      difficultyLabel: "난이도",
      categoryLabel: "카테고리",
      selectOption: "선택하세요",
      difficultyEasy: "쉬움",
      difficultyNormal: "보통",
      difficultyHard: "어려움",
      difficultyEasyOption: "쉬움 (+20 EXP / 20 DMG)",
      difficultyNormalOption: "보통 (+35 EXP / 35 DMG)",
      difficultyHardOption: "어려움 (+60 EXP / 60 DMG)",
      categoryStudy: "공부",
      categoryHealth: "건강",
      categoryLife: "생활",
      categoryHobby: "취미",
      questGuide: "퀘스트를 완료해 검술 수련을 이어가세요.",
      complete: "완료",
      edit: "수정",
      delete: "삭제",
      cancel: "취소",
      formEyebrowAdd: "NEW QUEST",
      formEyebrowEdit: "EDIT QUEST",
      formTitleAdd: "퀘스트 등록",
      formTitleEdit: "퀘스트 수정",
      formSubmitAdd: "퀘스트 등록",
      formSubmitEdit: "수정 완료",
      completedAt: "{{time}} 완료",
      timelineTitle: "타임라인",
      timelineDescription: "퀘스트 완료와 전투 결과가 시간순으로 기록됩니다.",
      timelineEmpty: "아직 기록이 없습니다.",
      statsTitle: "통계",
      playerGrowth: "사용자 성장",
      questStats: "퀘스트 통계",
      completedQuests: "완료한 퀘스트",
      remainingQuests: "남은 퀘스트",
      successStreak: "연속 성공",
      statusCompleted: "완료",
      battleStats: "수련 통계",
      defeatedMonsters: "수련 성공",
      totalDamage: "누적 피해량",
      currentMonsterHp: "목각 인형 내구도",
      overallStats: "전체 현황",
      periodStats: "기간별 통계",
      periodToday: "오늘",
      periodWeek: "일주일",
      periodMonth: "한달",
      periodCompleted: "기간 내 완료",
      periodEarnedExp: "획득 EXP",
      periodDamage: "누적 피해량",
      chartsTitle: "통계 그래프",
      periodChartsTitle: "기간별 그래프",
      questProgressChart: "퀘스트 진행 현황",
      completionTrendChart: "일별 퀘스트 완료 추이",
      difficultyChart: "난이도별 완료 현황",
      categoryChart: "카테고리별 완료 현황",
      chartCompleted: "완료",
      chartRemaining: "남은 퀘스트",
      chartDifficultyDataset: "완료 퀘스트 수",
      chartCategoryDataset: "완료 퀘스트 수",
      chartDailyCompletedDataset: "완료 퀘스트 수",
      levelValue: "LV. {{level}}",
      expValue: "EXP {{current}} / {{required}}",
      expRemaining: "다음 레벨까지 {{count}} EXP",
      unitQuests: "개",
      unitDays: "일째",
      unitMonsters: "회",
      settingsTitle: "설정",
      animationSetting: "전투 애니메이션",
      animationDescription: "공격 이펙트와 화면 흔들림을 사용합니다.",
      darkModeSetting: "다크모드",
      darkModeDescription: "밤에도 편안한 어두운 게임 화면으로 전환합니다.",
      languageSetting: "언어 설정",
      languageDescription: "화면에 표시할 언어를 선택합니다.",
      languageKorean: "한국어",
      languageEnglish: "English",
      resetDataSetting: "모험 데이터 초기화",
      resetDataDescription: "퀘스트, 레벨, 경험치와 전투 기록을 처음 상태로 되돌립니다.",
      resetButton: "초기화",
      footerText: "HTML · CSS · JavaScript로 만든 RPG형 자기관리 웹사이트",
      editDuringBattle: "전투 중에는 퀘스트를 수정할 수 없습니다.",
      titleRequired: "퀘스트 제목을 입력해 주세요.",
      difficultyRequired: "난이도를 선택해 주세요.",
      categoryRequired: "카테고리를 선택해 주세요.",
      questAdded: "새 퀘스트가 등록되었습니다. 완료하면 사무라이가 목각 인형을 벱니다!",
      questEdited: "퀘스트 정보가 수정되었습니다.",
      battleInProgress: "지금은 전투가 진행 중입니다. 잠시만 기다려 주세요.",
      deleteDuringBattle: "전투 중에는 퀘스트를 삭제할 수 없습니다.",
      deleteConfirm: "이 퀘스트를 삭제하시겠습니까?",
      resetDuringBattle: "전투가 끝난 뒤 초기화해 주세요.",
      resetConfirm: "모든 퀘스트와 전투 기록을 초기화하시겠습니까?",
      resetMessage: "모험 데이터가 초기화되었습니다. 새로운 퀘스트를 시작하세요.",
      resetComplete: "모험 데이터가 초기화되었습니다."
    }
  },
  en: {
    translation: {
      siteTitle: "Daily Quest Warrior",
      siteSubtitle: "Turn today's quests into sword training and strike the wooden dummy.",
      battleIdle: "",
      navQuest: "Quest",
      navTimeline: "Timeline",
      navStats: "Stats",
      navSettings: "Settings",
      questAddButton: "+ Add Quest",
      showCompletedQuests: "View Completed Quests",
      showActiveQuests: "View Active Quests",
      activeQuestTitle: "Active Quests",
      completedQuestTitle: "Completed Quests",
      emptyActiveQuests: "No active quests yet. Add your first quest and begin the battle.",
      emptyCompletedQuests: "No completed quests yet. Complete your first quest.",
      questTitleLabel: "Quest Title",
      questPlaceholder: "Example: Review JavaScript assignment",
      difficultyLabel: "Difficulty",
      categoryLabel: "Category",
      selectOption: "Select",
      difficultyEasy: "Easy",
      difficultyNormal: "Normal",
      difficultyHard: "Hard",
      difficultyEasyOption: "Easy (+20 EXP / 20 DMG)",
      difficultyNormalOption: "Normal (+35 EXP / 35 DMG)",
      difficultyHardOption: "Hard (+60 EXP / 60 DMG)",
      categoryStudy: "Study",
      categoryHealth: "Health",
      categoryLife: "Life",
      categoryHobby: "Hobby",
      questGuide: "Complete it to make the samurai strike the dummy.",
      complete: "Complete",
      edit: "Edit",
      delete: "Delete",
      cancel: "Cancel",
      formEyebrowAdd: "NEW QUEST",
      formEyebrowEdit: "EDIT QUEST",
      formTitleAdd: "Add Quest",
      formTitleEdit: "Edit Quest",
      formSubmitAdd: "Add Quest",
      formSubmitEdit: "Save Changes",
      completedAt: "Completed at {{time}}",
      timelineTitle: "Timeline",
      timelineDescription: "Quest completions and battle results are recorded in chronological order.",
      timelineEmpty: "No records yet.",
      statsTitle: "Stats",
      playerGrowth: "User Growth",
      questStats: "Quest Stats",
      completedQuests: "Completed Quests",
      remainingQuests: "Remaining Quests",
      successStreak: "Success Streak",
      statusCompleted: "Completed",
      battleStats: "Training Stats",
      defeatedMonsters: "Training Clears",
      totalDamage: "Total Damage",
      currentMonsterHp: "Dummy Durability",
      overallStats: "Overall",
      periodStats: "By Period",
      periodToday: "Today",
      periodWeek: "7 Days",
      periodMonth: "30 Days",
      periodCompleted: "Completed in Period",
      periodEarnedExp: "EXP Earned",
      periodDamage: "Damage Dealt",
      chartsTitle: "Stat Charts",
      periodChartsTitle: "Period Charts",
      questProgressChart: "Quest Progress",
      completionTrendChart: "Daily Quest Completions",
      difficultyChart: "Completed by Difficulty",
      categoryChart: "Completed by Category",
      chartCompleted: "Completed",
      chartRemaining: "Remaining",
      chartDifficultyDataset: "Completed Quests",
      chartCategoryDataset: "Completed Quests",
      chartDailyCompletedDataset: "Completed Quests",
      levelValue: "LV. {{level}}",
      expValue: "EXP {{current}} / {{required}}",
      expRemaining: "{{count}} EXP to next level",
      unitQuests: " quests",
      unitDays: " days",
      unitMonsters: " rounds",
      settingsTitle: "Settings",
      animationSetting: "Battle Animation",
      animationDescription: "Use attack effects and screen shake.",
      darkModeSetting: "Dark Mode",
      darkModeDescription: "Switch to a comfortable dark game screen.",
      languageSetting: "Language",
      languageDescription: "Choose the language shown on screen.",
      languageKorean: "Korean",
      languageEnglish: "English",
      resetDataSetting: "Reset Adventure Data",
      resetDataDescription: "Reset quests, level, EXP, and battle records.",
      resetButton: "Reset",
      footerText: "An RPG-style self-management website built with HTML, CSS, and JavaScript",
      editDuringBattle: "Quests cannot be edited during battle.",
      titleRequired: "Please enter a quest title.",
      difficultyRequired: "Please select a difficulty.",
      categoryRequired: "Please select a category.",
      questAdded: "New quest added. Complete it to make the samurai strike the dummy!",
      questEdited: "Quest information was updated.",
      battleInProgress: "A battle is already in progress. Please wait.",
      deleteDuringBattle: "Quests cannot be deleted during battle.",
      deleteConfirm: "Delete this quest?",
      resetDuringBattle: "Please reset after the battle ends.",
      resetConfirm: "Reset all quests and battle records?",
      resetMessage: "Adventure data was reset. Start a new quest.",
      resetComplete: "Adventure data was reset."
    }
  }
};

resources.ko.translation.showMissedQuests = "하지 못한 퀘스트 보기";
resources.ko.translation.missedQuestTitle = "하지 못한 퀘스트";
resources.ko.translation.emptyMissedQuests = "아직 하지 못한 퀘스트가 없습니다.";
resources.ko.translation.dueDateLabel = "수행 날짜";
resources.ko.translation.missedQuests = "하지 못한 퀘스트";
resources.ko.translation.todayPlan = "오늘 계획";
resources.ko.translation.completedToday = "오늘 완료";
resources.ko.translation.todayQuestStatus = "오늘 상태";
resources.ko.translation.todayQuestPending = "대기 중";
resources.ko.translation.todayQuestSuccess = "오늘 퀘스트 성공";
resources.ko.translation.todayQuestFailed = "오늘 퀘스트 실패";
resources.ko.translation.chartMissed = "하지 못한 퀘스트";
resources.ko.translation.due = "예정일 {{date}}";
resources.ko.translation.missedAt = "실패 처리 {{date}}";
resources.ko.translation.dueDateRequired = "수행 날짜를 선택해 주세요.";
resources.en.translation.showMissedQuests = "View Missed Quests";
resources.en.translation.missedQuestTitle = "Missed Quests";
resources.en.translation.emptyMissedQuests = "No missed quests yet.";
resources.en.translation.dueDateLabel = "Due Date";
resources.en.translation.missedQuests = "Missed Quests";
resources.en.translation.todayPlan = "Today's Plan";
resources.en.translation.completedToday = "Completed Today";
resources.en.translation.todayQuestStatus = "Today's Status";
resources.en.translation.todayQuestPending = "Pending";
resources.en.translation.todayQuestSuccess = "Daily Quest Success";
resources.en.translation.todayQuestFailed = "Daily Quest Failed";
resources.en.translation.chartMissed = "Missed";
resources.en.translation.due = "Due {{date}}";
resources.en.translation.missedAt = "Missed At {{date}}";
resources.en.translation.dueDateRequired = "Please select a due date.";
resources.ko.translation.dueDateLabel = "\ub0a0\uc9dc";
resources.ko.translation.planDate = "\ub0a0\uc9dc";
resources.ko.translation.failedDate = "\uc2e4\ud328\uc77c";
resources.ko.translation.due = "\ub0a0\uc9dc {{date}}";
resources.ko.translation.missedAt = "\uc2e4\ud328\uc77c {{date}}";
resources.ko.translation.dueDateRequired = "\ub0a0\uc9dc\ub97c \uc120\ud0dd\ud574 \uc8fc\uc138\uc694.";
resources.ko.translation.pastDateNotAllowed = "\uc624\ub298\ubcf4\ub2e4 \uc774\uc804 \ub0a0\uc9dc\ub294 \uc120\ud0dd\ud560 \uc218 \uc5c6\uc2b5\ub2c8\ub2e4.";
resources.ko.translation.scheduleType = "\uc77c\uc815 \uc720\ud615";
resources.ko.translation.singleSchedule = "\ub2e8\uc77c";
resources.ko.translation.rangeSchedule = "\uae30\uac04";
resources.ko.translation.repeatSchedule = "\ubc18\ubcf5";
resources.ko.translation.startDate = "\uc2dc\uc791\uc77c";
resources.ko.translation.endDate = "\uc885\ub8cc\uc77c";
resources.ko.translation.repeatType = "\ubc18\ubcf5 \uc8fc\uae30";
resources.ko.translation.dailyRepeat = "\ub9e4\uc77c";
resources.ko.translation.every2DaysRepeat = "\uc774\ud2c0\ub9c8\ub2e4";
resources.ko.translation.weeklyRepeat = "\uc77c\uc8fc\uc77c\ub9c8\ub2e4";
resources.ko.translation.every2WeeksRepeat = "2\uc8fc\ub9c8\ub2e4";
resources.ko.translation.monthlyRepeat = "\ud55c\ub2ec\ub9c8\ub2e4";
resources.ko.translation.every2MonthsRepeat = "\ub450 \ub2ec\ub9c8\ub2e4";
resources.ko.translation.dateRange = "\uae30\uac04";
resources.ko.translation.occurrenceDate = "\uc218\ud589\uc77c";
resources.ko.translation.failedOccurrenceDate = "\uc2e4\ud328 \ub300\uc0c1 \ub0a0\uc9dc";
resources.ko.translation.startDateRequired = "\uc2dc\uc791\uc77c\uc744 \uc120\ud0dd\ud574 \uc8fc\uc138\uc694.";
resources.ko.translation.endDateRequired = "\uc885\ub8cc\uc77c\uc744 \uc120\ud0dd\ud574 \uc8fc\uc138\uc694.";
resources.ko.translation.repeatTypeRequired = "\ubc18\ubcf5 \uc8fc\uae30\ub97c \uc120\ud0dd\ud574 \uc8fc\uc138\uc694.";
resources.ko.translation.invalidDateRange = "\uc2dc\uc791\uc77c\uc740 \uc885\ub8cc\uc77c\ubcf4\ub2e4 \ub4a4\uc77c \uc218 \uc5c6\uc2b5\ub2c8\ub2e4.";
resources.ko.translation.repeatAlreadyCompleted = "\uc624\ub298 \ubc18\ubcf5 \ud018\uc2a4\ud2b8\ub294 \uc774\ubbf8 \uc644\ub8cc\ub418\uc5c8\uc2b5\ub2c8\ub2e4.";
resources.ko.translation.noQuestsPlannedToday = "\uc624\ub298 \uacc4\ud68d\ub41c \ud018\uc2a4\ud2b8\uac00 \uc5c6\uc2b5\ub2c8\ub2e4.";
resources.ko.translation.repeatHelper = "\ubc18\ubcf5\uc744 \uc120\ud0dd\ud558\uba74 \uc2dc\uc791\uc77c\ubd80\ud130 \uc8fc\uae30\uc5d0 \ub9de\ub294 \ub0a0\uc5d0 \uc790\ub3d9\uc73c\ub85c \uc624\ub298 \ud018\uc2a4\ud2b8\uc5d0 \ub098\ud0c0\ub0a9\ub2c8\ub2e4.";
resources.en.translation.dueDateLabel = "Date";
resources.en.translation.planDate = "Date";
resources.en.translation.failedDate = "Failed Date";
resources.en.translation.due = "Date {{date}}";
resources.en.translation.missedAt = "Failed Date {{date}}";
resources.en.translation.dueDateRequired = "Please select a date.";
resources.en.translation.pastDateNotAllowed = "You cannot select a date before today.";
resources.en.translation.scheduleType = "Schedule Type";
resources.en.translation.singleSchedule = "Single Day";
resources.en.translation.rangeSchedule = "Date Range";
resources.en.translation.repeatSchedule = "Repeat";
resources.en.translation.startDate = "Start Date";
resources.en.translation.endDate = "End Date";
resources.en.translation.repeatType = "Repeat Cycle";
resources.en.translation.dailyRepeat = "Daily";
resources.en.translation.every2DaysRepeat = "Every 2 Days";
resources.en.translation.weeklyRepeat = "Every Week";
resources.en.translation.every2WeeksRepeat = "Every 2 Weeks";
resources.en.translation.monthlyRepeat = "Every Month";
resources.en.translation.every2MonthsRepeat = "Every 2 Months";
resources.en.translation.dateRange = "Date Range";
resources.en.translation.occurrenceDate = "Occurrence Date";
resources.en.translation.failedOccurrenceDate = "Failed Date";
resources.en.translation.startDateRequired = "Please select a start date.";
resources.en.translation.endDateRequired = "Please select an end date.";
resources.en.translation.repeatTypeRequired = "Please select a repeat cycle.";
resources.en.translation.invalidDateRange = "The start date cannot be later than the end date.";
resources.en.translation.repeatAlreadyCompleted = "This repeating quest has already been completed today.";
resources.en.translation.noQuestsPlannedToday = "No quests planned for today.";
resources.en.translation.repeatHelper = "Choose Repeat first, then select how often it should appear automatically from the start date.";
resources.ko.translation.singleSchedule = "하루";
resources.ko.translation.singleScheduleTitle = "하루 퀘스트";
resources.ko.translation.singleScheduleDesc = "선택한 하루 안에 완료";
resources.ko.translation.rangeSchedule = "기간";
resources.ko.translation.rangeScheduleTitle = "기간 퀘스트";
resources.ko.translation.rangeScheduleDesc = "기간 안에 한 번 완료";
resources.ko.translation.repeatScheduleTitle = "반복 퀘스트";
resources.ko.translation.repeatScheduleDesc = "주기에 맞춰 자동 등장";
resources.ko.translation.weeklyRepeat = "일주일마다";
resources.ko.translation.monthlyRepeat = "한달마다";
resources.ko.translation.failedOccurrenceDate = "실패한 날짜";
resources.ko.translation.singleHelp = "선택한 하루 안에 완료해야 하는 퀘스트입니다.";
resources.ko.translation.rangeHelp = "기간 안에 한 번만 완료하면 되는 퀘스트입니다.";
resources.ko.translation.repeatHelp = "한 번 등록하면 주기에 맞춰 자동으로 다시 나타나는 퀘스트입니다.";
resources.ko.translation.repeatInfoTitle = "자동 반복 안내";
resources.ko.translation.repeatInfoText = "반복 퀘스트는 완료해도 삭제되지 않습니다.\n선택한 주기에 맞는 날 다시 오늘의 퀘스트에 자동으로 나타납니다.";
resources.ko.translation.autoAppear = "자동 등장";
resources.en.translation.singleSchedule = "Single";
resources.en.translation.singleScheduleTitle = "Single Quest";
resources.en.translation.singleScheduleDesc = "Complete on one selected day";
resources.en.translation.rangeSchedule = "Range";
resources.en.translation.rangeScheduleTitle = "Range Quest";
resources.en.translation.rangeScheduleDesc = "Complete once during the period";
resources.en.translation.repeatScheduleTitle = "Repeating Quest";
resources.en.translation.repeatScheduleDesc = "Appears automatically";
resources.en.translation.weeklyRepeat = "Weekly";
resources.en.translation.monthlyRepeat = "Monthly";
resources.en.translation.singleHelp = "This quest must be completed on the selected day.";
resources.en.translation.rangeHelp = "This quest only needs to be completed once during the selected period.";
resources.en.translation.repeatHelp = "Once registered, this quest appears automatically on scheduled days.";
resources.en.translation.repeatInfoTitle = "Auto Repeat Guide";
resources.en.translation.repeatInfoText = "Repeating quests are not deleted after completion.\nThey automatically appear again on the scheduled days.";
resources.en.translation.autoAppear = "Auto Appears";
resources.ko.translation.siteSubtitle = "오늘의 퀘스트를 완수하고 사무라이를 성장시키세요.";
resources.ko.translation.battleIdle = "";
resources.ko.translation.questAdded = "새 퀘스트가 등록되었습니다. 완료하면 사무라이가 목각 인형을 벱니다!";
resources.ko.translation.questGuide = "퀘스트를 완료해 검술 수련을 이어가세요.";
resources.ko.translation.timelineDescription = "퀘스트 완료와 수련 기록이 시간순으로 남습니다.";
resources.ko.translation.playerGrowth = "사용자 성장";
resources.ko.translation.battleStats = "수련 통계";
resources.ko.translation.defeatedMonsters = "수련 성공";
resources.ko.translation.currentMonsterHp = "목각 인형 내구도";
resources.ko.translation.unitMonsters = "회";
resources.ko.translation.battleAttackStart = "사무라이가 '{{title}}' 퀘스트를 마치고 검격을 날립니다!";
resources.ko.translation.battleQuestDone = "퀘스트 완료! 사무라이가 목각 인형을 베었습니다. {{damage}} 내구도 감소!";
resources.ko.translation.battleMonsterDefeat = "목각 인형을 베어냈습니다! 수련 성공!";
resources.ko.translation.battleNewMonster = "목각 인형의 내구도가 회복되었습니다. 새로운 수련이 시작됩니다.";
resources.ko.translation.timelineQuestComplete = "{{title}} 퀘스트 완료! EXP +{{exp}}";
resources.ko.translation.timelineDamage = "검격이 목각 인형에 적중했습니다. {{damage}} 내구도 감소!";
resources.ko.translation.timelineMonsterDefeat = "목각 인형을 베어냈습니다!";
resources.ko.translation.timelineLevelUp = "레벨 상승! LV. {{level}}";
resources.ko.translation.timelineNewMonster = "목각 인형의 내구도가 회복되었습니다. 새로운 수련이 시작되었습니다.";
resources.ko.translation.monsterIdleAlt = "수련용 목각 인형";
resources.ko.translation.dummyDurability = "내구도";
resources.ko.translation.editUserInfo = "사용자 정보 수정";
resources.ko.translation.userInfoDescription = "닉네임을 저장할 수 있습니다.";
resources.ko.translation.samuraiName = "닉네임";
resources.ko.translation.saveUserInfo = "저장";
resources.ko.translation.userInfoSaved = "사용자 정보가 저장되었습니다.";
resources.ko.translation.defaultSamuraiName = "닉네임을 입력해주세요";
resources.ko.translation.samuraiIdleAlt = "대기 중인 사무라이 고양이";
resources.ko.translation.samuraiAttackAlt = "{{difficulty}} 검격을 펼치는 사무라이 고양이";
resources.ko.translation.dummyBrokenAlt = "베어진 목각 인형";
resources.en.translation.siteSubtitle = "Turn today's quests into sword training and strike the wooden dummy.";
resources.en.translation.battleIdle = "";
resources.en.translation.questAdded = "New quest added. Complete it to make the samurai strike the dummy!";
resources.en.translation.questGuide = "Complete it to make the samurai strike the dummy.";
resources.en.translation.timelineDescription = "Quest completions and training results are recorded in chronological order.";
resources.en.translation.playerGrowth = "User Growth";
resources.en.translation.battleStats = "Training Stats";
resources.en.translation.defeatedMonsters = "Training Clears";
resources.en.translation.currentMonsterHp = "Dummy Durability";
resources.en.translation.unitMonsters = " rounds";
resources.en.translation.battleAttackStart = "The samurai finishes '{{title}}' and unleashes a slash!";
resources.en.translation.battleQuestDone = "Quest complete! The samurai slashed the wooden dummy. Durability -{{damage}}!";
resources.en.translation.battleMonsterDefeat = "You cut down the wooden dummy! Training complete!";
resources.en.translation.battleNewMonster = "The wooden dummy has been restored. A new training round has begun.";
resources.en.translation.timelineQuestComplete = "Quest completed: {{title}}! EXP +{{exp}}";
resources.en.translation.timelineDamage = "The slash hit the wooden dummy. Durability -{{damage}}!";
resources.en.translation.timelineMonsterDefeat = "You cut down the wooden dummy!";
resources.en.translation.timelineLevelUp = "Training level up! LV. {{level}}";
resources.en.translation.timelineNewMonster = "The wooden dummy has been restored. A new training round has begun.";
resources.en.translation.monsterIdleAlt = "Training dummy ready for the next strike";
resources.en.translation.dummyDurability = "Durability";
resources.en.translation.editUserInfo = "Edit User Info";
resources.en.translation.userInfoDescription = "Save your nickname.";
resources.en.translation.samuraiName = "Nickname";
resources.en.translation.saveUserInfo = "Save";
resources.en.translation.userInfoSaved = "User info saved.";
resources.en.translation.defaultSamuraiName = "Please enter a nickname";
resources.en.translation.samuraiIdleAlt = "Samurai cat in a ready stance";
resources.en.translation.samuraiAttackAlt = "Samurai cat delivering a {{difficulty}} slash";
resources.en.translation.dummyBrokenAlt = "Broken wooden dummy";

var difficultyTranslationKeys = {
  easy: "difficultyEasy",
  normal: "difficultyNormal",
  hard: "difficultyHard"
};

var categoryTranslationKeys = {
  study: "categoryStudy",
  health: "categoryHealth",
  life: "categoryLife",
  hobby: "categoryHobby"
};

var repeatTranslationKeys = {
  daily: "dailyRepeat",
  every2days: "every2DaysRepeat",
  weekly: "weeklyRepeat",
  every2weeks: "every2WeeksRepeat",
  monthly: "monthlyRepeat",
  every2months: "every2MonthsRepeat"
};

var scheduleTypeInfo = {
  single: true,
  range: true,
  repeat: true
};

// 전투 보상 / 이미지 데이터
var difficultyInfo = {
  easy: {
    name: "쉬움",
    exp: 20,
    damage: 20,
    attackImage: "assets/samurai_cat_attack_light.png",
    effectImage: "assets/effect_light.png",
    effectText: "LIGHT SLASH!",
    className: "badge-easy"
  },
  normal: {
    name: "보통",
    exp: 35,
    damage: 35,
    attackImage: "assets/samurai_cat_attack_normal.png",
    effectImage: "assets/effect_normal.png",
    effectText: "COMBO STRIKE!",
    className: "badge-normal"
  },
  hard: {
    name: "어려움",
    exp: 60,
    damage: 60,
    attackImage: "assets/samurai_cat_attack_heavy.png",
    effectImage: "assets/effect_heavy.png",
    effectText: "HEAVY BREAK!",
    className: "badge-hard"
  }
};

var categoryInfo = {
  study: "공부",
  health: "건강",
  life: "생활",
  hobby: "취미"
};

var monsterNames = [
  "수련용 목각 인형"
];
var monsterNameTranslations = {
  ko: monsterNames,
  en: [
    "Training Dummy"
  ]
};

function getMonsterName(index) {
  var names = monsterNameTranslations[currentLanguage] || monsterNameTranslations.ko;

  if (names[index] !== undefined) {
    return names[index];
  }

  return monsterNameTranslations.ko[index] || "";
}

var currentMonsterIndex = 0;
var monster = {
  hp: 120,
  maxHp: 120
};

var warriorRunImage = "assets/samurai_cat_idle_draw_ready.png";
var monsterIdleImage = "assets/wooden_dummy.png";
// 전투 대상 기본 상태
var monsterHitImage = monsterIdleImage;
var monsterDeadImage = monsterIdleImage;

// 퀘스트 DOM 요소
var questForm = document.getElementById("questForm");
var questTitleInput = document.getElementById("questTitle");
var questDifficultySelect = document.getElementById("questDifficulty");
var questCategorySelect = document.getElementById("questCategory");
var questScheduleTypeSelect = document.getElementById("questScheduleType");
var scheduleTypeButtons = document.querySelectorAll("[data-schedule-type]");
var questDueDateInput = document.getElementById("questDueDate");
var questStartDateInput = document.getElementById("questStartDate");
var questEndDateInput = document.getElementById("questEndDate");
var questRepeatTypeSelect = document.getElementById("questRepeatType");
var questDueDateRow = document.getElementById("questDueDateRow");
var questStartDateRow = document.getElementById("questStartDateRow");
var questEndDateRow = document.getElementById("questEndDateRow");
var questRepeatTypeRow = document.getElementById("questRepeatTypeRow");
var questScheduleHelp = document.getElementById("questScheduleHelp");
var repeatInfoBox = document.getElementById("repeatInfoBox");
var repeatCycleButtons = document.querySelectorAll("[data-repeat-type]");
var questListElement = document.getElementById("questList");
var emptyQuestMessage = document.getElementById("emptyQuestMessage");
var questViewButtons = document.querySelectorAll("[data-quest-view]");
var questViews = document.querySelectorAll(".quest-view");
var completedQuestListElement = document.getElementById("completedQuestItems");
var emptyCompletedQuestMessage = document.getElementById("emptyCompletedQuestMessage");
var missedQuestListElement = document.getElementById("missedQuestItems");
var emptyMissedQuestMessage = document.getElementById("emptyMissedQuestMessage");
var openQuestFormButton = document.getElementById("openQuestFormButton");
var questFormModal = document.getElementById("questFormModal");
var questFormEyebrow = document.getElementById("questFormEyebrow");
var questFormTitle = document.getElementById("questFormTitle");
var questSubmitButton = document.getElementById("questSubmitButton");
var cancelQuestFormButton = document.getElementById("cancelQuestFormButton");

// 전투 DOM 요소
var battleStage = document.getElementById("battleStage");
var battleMessage = document.getElementById("battleMessage");
var warriorImage = document.getElementById("warriorImage");
var monsterImage = document.getElementById("monsterImage");
var monsterName = document.getElementById("monsterName");
var attackEffect = document.getElementById("attackEffect");
var attackWord = document.getElementById("attackWord");
var damageMark = document.querySelector(".damage-mark");
var streakDaysValue = document.getElementById("streakDaysValue");
var completedCountValue = document.getElementById("completedCountValue");
var remainingQuestValue = document.getElementById("remainingQuestValue");
var monsterHpText = document.getElementById("monsterHpText");
var monsterHpFill = document.getElementById("monsterHpFill");
var playerLevelValue = document.getElementById("playerLevelValue");
var playerExpText = document.getElementById("playerExpText");
var playerExpBar = document.getElementById("playerExpBar");
var playerExpFill = document.getElementById("playerExpFill");
var playerNameDisplay = document.getElementById("playerNameDisplay");

// 공통 DOM 요소
var tabButtons = document.querySelectorAll(".tab-button");
var tabContents = document.querySelectorAll(".tab-content");
var timelineListElement = document.getElementById("timelineList");
var emptyTimelineMessage = document.getElementById("emptyTimelineMessage");
var statsLevelValue = document.getElementById("statsLevelValue");
var statsExpText = document.getElementById("statsExpText");
var statsExpRemaining = document.getElementById("statsExpRemaining");
var statsExpBar = document.querySelector(".stats-exp-bar");
var statsExpFill = document.getElementById("statsExpFill");
var statsCompletedValue = document.getElementById("statsCompletedValue");
var statsRemainingValue = document.getElementById("statsRemainingValue");
var statsStreakValue = document.getElementById("statsStreakValue");
var statsMissedValue = document.getElementById("statsMissedValue");
var statsTodayPlanValue = document.getElementById("statsTodayPlanValue");
var statsTodayCompletedValue = document.getElementById("statsTodayCompletedValue");
var statsTodayStatusValue = document.getElementById("statsTodayStatusValue");
var statsDefeatedValue = document.getElementById("statsDefeatedValue");
var statsDamageValue = document.getElementById("statsDamageValue");
var statsMonsterHpValue = document.getElementById("statsMonsterHpValue");
var statsPlayerName = document.getElementById("statsPlayerName");
var questProgressChartCanvas = document.getElementById("questProgressChart");
var difficultyChartCanvas = document.getElementById("difficultyChart");
var categoryChartCanvas = document.getElementById("categoryChart");
var questProgressChartTitle = document.getElementById("questProgressChartTitle");
var chartSectionTitle = document.getElementById("chartSectionTitle");
var statsViewButtons = document.querySelectorAll("[data-stats-view]");
var statsPeriodButtons = document.querySelectorAll("[data-stats-period]");
var overallStatsCards = document.getElementById("overallStatsCards");
var periodControls = document.getElementById("periodControls");
var periodStatsCards = document.getElementById("periodStatsCards");
var periodCompletedValue = document.getElementById("periodCompletedValue");
var periodExpValue = document.getElementById("periodExpValue");
var periodDamageValue = document.getElementById("periodDamageValue");
var animationToggle = document.getElementById("animationToggle");
var darkModeToggle = document.getElementById("darkModeToggle");
var languageButtons = document.querySelectorAll(".language-button");
var resetDataButton = document.getElementById("resetDataButton");
var samuraiNameInput = document.getElementById("samuraiNameInput");
var saveUserInfoButton = document.getElementById("saveUserInfoButton");
var currentDateTime = document.getElementById("currentDateTime");
var questSortable = null;
var editingQuestId = null;
var questProgressChartInstance = null;
var difficultyChartInstance = null;
var categoryChartInstance = null;
var statsViewMode = "overall";
var statsPeriod = "today";

// ================================
// 이벤트 연결
// ================================
questForm.addEventListener("submit", addQuest);
openQuestFormButton.addEventListener("click", openQuestFormForAdd);
cancelQuestFormButton.addEventListener("click", closeQuestForm);
if (questScheduleTypeSelect !== null) {
  questScheduleTypeSelect.addEventListener("change", changeQuestScheduleType);
}
for (var questScheduleButtonIndex = 0; questScheduleButtonIndex < scheduleTypeButtons.length; questScheduleButtonIndex++) {
  scheduleTypeButtons[questScheduleButtonIndex].addEventListener("click", changeQuestScheduleTypeByButton);
}
if (questRepeatTypeSelect !== null) {
  questRepeatTypeSelect.addEventListener("change", syncQuestRepeatTypeButtons);
}
for (var repeatCycleButtonIndex = 0; repeatCycleButtonIndex < repeatCycleButtons.length; repeatCycleButtonIndex++) {
  repeatCycleButtons[repeatCycleButtonIndex].addEventListener("click", changeQuestRepeatTypeByButton);
}
if (questStartDateInput !== null) {
  questStartDateInput.addEventListener("change", syncQuestScheduleDateBounds);
}
animationToggle.addEventListener("change", changeAnimationSetting);
darkModeToggle.addEventListener("change", changeDarkModeSetting);
resetDataButton.addEventListener("click", resetGameData);
if (saveUserInfoButton !== null) {
  saveUserInfoButton.addEventListener("click", saveUserInfo);
}

for (var i = 0; i < tabButtons.length; i++) {
  tabButtons[i].addEventListener("click", changeTab);
}

for (var j = 0; j < questViewButtons.length; j++) {
  questViewButtons[j].addEventListener("click", changeQuestView);
}

for (var k = 0; k < languageButtons.length; k++) {
  languageButtons[k].addEventListener("click", changeLanguage);
}

for (var l = 0; l < statsViewButtons.length; l++) {
  statsViewButtons[l].addEventListener("click", changeStatsView);
}

for (var m = 0; m < statsPeriodButtons.length; m++) {
  statsPeriodButtons[m].addEventListener("click", changeStatsPeriod);
}

// 초기 화면 준비
loadData();
refreshQuestData({
  save: true,
  syncStreakFromRecords: true
});
initializeI18n();
loadMonster(false);
initializeQuestSortable();
setQuestDueDateDefault();
renderQuestList();
renderCompletedQuestList();
renderMissedQuestList();
renderTimeline();
updateStatus();
applyLanguage();
updateDateTime();
setInterval(updateDateTime, 1000);

// ================================
// EXP / 레벨 처리
// ================================
function getNeedExp() {
  return player.level * 100;
}

function getDefaultPlayerName(language) {
  var defaultLanguage = "ko";

  if (language === "en") {
    defaultLanguage = "en";
  }

  var languageResource = resources[defaultLanguage] || resources.ko;

  return languageResource.translation.defaultSamuraiName || "Please enter a nickname";
}

function isDefaultProfileValue(value) {
  var trimmedValue = "";

  if (typeof value === "string") {
    trimmedValue = value.trim();
  }

  if (trimmedValue === "") {
    return true;
  }

  return (
    trimmedValue === getDefaultPlayerName("ko") ||
    trimmedValue === getDefaultPlayerName("en")
  );
}

function ensurePlayerProfileDefaults() {
  if (typeof player.name !== "string" || player.name.trim() === "") {
    player.name = getDefaultPlayerName(currentLanguage);
  } else {
    player.name = player.name.trim();
  }
}

function getPlayerDisplayName() {
  ensurePlayerProfileDefaults();

  return player.name;
}

// ================================
// 화면 렌더링
// ================================
function renderPlayerProfile() {
  var displayName = getPlayerDisplayName();

  if (playerNameDisplay !== null) {
    playerNameDisplay.textContent = displayName;
  }

  if (statsPlayerName !== null) {
    statsPlayerName.textContent = displayName;
  }
}

function renderUserInfoForm() {
  if (samuraiNameInput !== null) {
    var displayName = getPlayerDisplayName();
    var inputValue = displayName;

    if (isDefaultProfileValue(displayName) === true) {
      inputValue = "";
    }

    samuraiNameInput.value = inputValue;
  }
}

// ================================
// 날짜 유틸 함수
// ================================
function getDateString(date) {
  var year = date.getFullYear();
  var month = date.getMonth() + 1;
  var day = date.getDate();

  if (month < 10) {
    month = "0" + month;
  }

  if (day < 10) {
    day = "0" + day;
  }

  return year + "-" + month + "-" + day;
}

function getTodayString() {
  return getDateString(new Date());
}

function normalizeDateString(dateString) {
  if (typeof dateString === "string" && /^\d{4}-\d{2}-\d{2}$/.test(dateString)) {
    return dateString;
  }

  if (typeof dateString === "string" && dateString !== "") {
    var parsedDate = new Date(dateString);

    if (isNaN(parsedDate.getTime()) === false) {
      return getDateString(parsedDate);
    }
  }

  return getTodayString();
}

function parseDateString(dateString) {
  if (typeof dateString !== "string" || dateString === "") {
    return null;
  }

  var normalizedDate = normalizeDateString(dateString);
  var parts = normalizedDate.split("-");

  return new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
}

function isPastDate(dateString) {
  return normalizeDateString(dateString) < getTodayString();
}

function getDateDiff(dateString1, dateString2) {
  var date1 = parseDateString(dateString1);
  var date2 = parseDateString(dateString2);

  if (date1 === null || date2 === null) {
    return 0;
  }

  var diffTime = date2.getTime() - date1.getTime();
  return Math.floor(diffTime / (1000 * 60 * 60 * 24));
}

function getOffsetDateString(dateString, offsetDays) {
  var baseDate = parseDateString(dateString);

  if (baseDate === null) {
    baseDate = parseDateString(getTodayString());
  }

  baseDate.setDate(baseDate.getDate() + offsetDays);
  return getDateString(baseDate);
}

// ================================
// 퀘스트 일정 처리
// ================================
function normalizeScheduleType(scheduleType) {
  if (scheduleTypeInfo[scheduleType] === true) {
    return scheduleType;
  }

  return "single";
}

function normalizeRepeatType(repeatType) {
  if (repeatTranslationKeys[repeatType] !== undefined) {
    return repeatType;
  }

  return "daily";
}

function normalizeDateList(dateList) {
  var normalizedList = [];

  if (Array.isArray(dateList) === false) {
    return normalizedList;
  }

  for (var i = 0; i < dateList.length; i++) {
    var normalizedDate = normalizeDateString(dateList[i]);

    if (normalizedList.indexOf(normalizedDate) === -1) {
      normalizedList.push(normalizedDate);
    }
  }

  normalizedList.sort();
  return normalizedList;
}

function addUniqueDateValue(dateList, dateString) {
  var normalizedDate = normalizeDateString(dateString);

  if (Array.isArray(dateList) === false) {
    dateList = [];
  }

  if (dateList.indexOf(normalizedDate) === -1) {
    dateList.push(normalizedDate);
    dateList.sort();
    return true;
  }

  return false;
}

function getRepeatTypeLabel(repeatType) {
  return translate(repeatTranslationKeys[normalizeRepeatType(repeatType)]);
}

function getLastDayOfMonth(year, monthIndex) {
  return new Date(year, monthIndex + 1, 0).getDate();
}

function getMonthDiff(dateString1, dateString2) {
  var date1 = parseDateString(dateString1);
  var date2 = parseDateString(dateString2);

  if (date1 === null || date2 === null) {
    return 0;
  }

  return (date2.getFullYear() - date1.getFullYear()) * 12 + (date2.getMonth() - date1.getMonth());
}

function isMonthlyRepeatMatch(startDateString, targetDateString, monthInterval) {
  var startDate = parseDateString(startDateString);
  var targetDate = parseDateString(targetDateString);

  if (startDate === null || targetDate === null || targetDate < startDate) {
    return false;
  }

  var monthDiff = getMonthDiff(startDateString, targetDateString);

  if (monthDiff < 0 || monthDiff % monthInterval !== 0) {
    return false;
  }

  var lastDayOfTargetMonth = getLastDayOfMonth(targetDate.getFullYear(), targetDate.getMonth());
  var expectedDay = Math.min(startDate.getDate(), lastDayOfTargetMonth);

  return targetDate.getDate() === expectedDay;
}

// ================================
// single / range / repeat 처리
// ================================
function isRepeatQuestPlannedOnDate(quest, dateString) {
  var normalizedDate = normalizeDateString(dateString);
  var startDate = normalizeDateString(quest.startDate);

  if (normalizedDate < startDate) {
    return false;
  }

  var dayDiff = getDateDiff(startDate, normalizedDate);
  var repeatType = normalizeRepeatType(quest.repeatType);

  if (repeatType === "daily") {
    return true;
  }

  if (repeatType === "every2days") {
    return dayDiff % 2 === 0;
  }

  if (repeatType === "weekly") {
    return dayDiff % 7 === 0;
  }

  if (repeatType === "every2weeks") {
    return dayDiff % 14 === 0;
  }

  if (repeatType === "monthly") {
    return isMonthlyRepeatMatch(startDate, normalizedDate, 1);
  }

  if (repeatType === "every2months") {
    return isMonthlyRepeatMatch(startDate, normalizedDate, 2);
  }

  return false;
}

function getRepeatOccurrenceDate(quest) {
  if (typeof quest.occurrenceDate === "string" && quest.occurrenceDate !== "") {
    return normalizeDateString(quest.occurrenceDate);
  }

  if (typeof quest.dueDate === "string" && quest.dueDate !== "") {
    return normalizeDateString(quest.dueDate);
  }

  return getTodayString();
}

function isQuestPlannedForDate(quest, dateString) {
  if (quest === null || typeof quest !== "object") {
    return false;
  }

  ensureQuestDates(quest);
  var normalizedDate = normalizeDateString(dateString);

  if (quest.scheduleType === "single") {
    return quest.dueDate === normalizedDate;
  }

  if (quest.scheduleType === "range") {
    return quest.startDate <= normalizedDate && normalizedDate <= quest.endDate;
  }

  if (quest.scheduleType === "repeat") {
    return isRepeatQuestPlannedOnDate(quest, normalizedDate);
  }

  return false;
}

function findCompletedQuestOccurrence(quest, dateString) {
  var normalizedDate = normalizeDateString(dateString);

  for (var i = 0; i < completedQuestList.length; i++) {
    var completedQuest = ensureCompletedQuestDates(completedQuestList[i]);

    if (quest.scheduleType === "repeat") {
      if (
        completedQuest.scheduleType === "repeat" &&
        String(completedQuest.originalQuestId) === String(quest.id) &&
        getRepeatOccurrenceDate(completedQuest) === normalizedDate
      ) {
        return completedQuest;
      }
    } else if (String(completedQuest.id) === String(quest.id)) {
      return completedQuest;
    }
  }

  return null;
}

function findMissedQuestOccurrence(quest, dateString) {
  var normalizedDate = normalizeDateString(dateString);

  for (var i = 0; i < missedQuestList.length; i++) {
    var missedQuest = ensureMissedQuestDates(missedQuestList[i]);

    if (quest.scheduleType === "repeat") {
      if (
        missedQuest.scheduleType === "repeat" &&
        String(missedQuest.originalQuestId) === String(quest.id) &&
        getRepeatOccurrenceDate(missedQuest) === normalizedDate
      ) {
        return missedQuest;
      }
    } else if (String(missedQuest.id) === String(quest.id)) {
      return missedQuest;
    }
  }

  return null;
}

function isQuestCompletedOnDate(quest, dateString) {
  if (quest === null || typeof quest !== "object") {
    return false;
  }

  ensureQuestDates(quest);
  var normalizedDate = normalizeDateString(dateString);

  if (quest.scheduleType === "repeat") {
    if (Array.isArray(quest.completedDates) && quest.completedDates.indexOf(normalizedDate) !== -1) {
      return true;
    }

    return findCompletedQuestOccurrence(quest, normalizedDate) !== null;
  }

  return findCompletedQuestOccurrence(quest, normalizedDate) !== null;
}

function isQuestMissedOnDate(quest, dateString) {
  if (quest === null || typeof quest !== "object") {
    return false;
  }

  ensureQuestDates(quest);
  var normalizedDate = normalizeDateString(dateString);

  if (quest.scheduleType === "repeat") {
    if (Array.isArray(quest.missedDates) && quest.missedDates.indexOf(normalizedDate) !== -1) {
      return true;
    }

    return findMissedQuestOccurrence(quest, normalizedDate) !== null;
  }

  return findMissedQuestOccurrence(quest, normalizedDate) !== null;
}

function inferStoredScheduleType(questData) {
  if (questData !== null && typeof questData === "object") {
    if (scheduleTypeInfo[questData.scheduleType] === true) {
      return questData.scheduleType;
    }

    if (
      typeof questData.repeatType === "string" ||
      Array.isArray(questData.completedDates) === true ||
      Array.isArray(questData.missedDates) === true ||
      typeof questData.occurrenceDate === "string"
    ) {
      return "repeat";
    }

    if (
      typeof questData.startDate === "string" && questData.startDate !== "" ||
      typeof questData.endDate === "string" && questData.endDate !== ""
    ) {
      return "range";
    }
  }

  return "single";
}

function ensureQuestDates(quest) {
  if (quest === null || typeof quest !== "object") {
    return quest;
  }

  quest.scheduleType = normalizeScheduleType(quest.scheduleType);

  if (quest.scheduleType === "range") {
    quest.startDate = normalizeDateString(quest.startDate || quest.dueDate || quest.createdAt);
    quest.endDate = normalizeDateString(quest.endDate || quest.dueDate || quest.startDate);

    if (quest.endDate < quest.startDate) {
      quest.endDate = quest.startDate;
    }

    quest.dueDate = quest.endDate;
  } else if (quest.scheduleType === "repeat") {
    quest.startDate = normalizeDateString(quest.startDate || quest.dueDate || quest.createdAt);
    quest.repeatType = normalizeRepeatType(quest.repeatType);
    quest.completedDates = normalizeDateList(quest.completedDates);
    quest.missedDates = normalizeDateList(quest.missedDates);
    quest.dueDate = quest.startDate;
  } else {
    quest.dueDate = normalizeDateString(quest.dueDate || quest.startDate || quest.createdAt);
  }

  if (typeof quest.createdAt === "string" && quest.createdAt !== "") {
    quest.createdAt = normalizeDateString(quest.createdAt);
  } else if (quest.scheduleType === "range" || quest.scheduleType === "repeat") {
    quest.createdAt = quest.startDate;
  } else {
    quest.createdAt = quest.dueDate;
  }

  return quest;
}

function ensureCompletedQuestDates(quest) {
  if (quest === null || typeof quest !== "object") {
    return quest;
  }

  quest.scheduleType = normalizeScheduleType(quest.scheduleType);

  if (quest.scheduleType === "range") {
    quest.startDate = normalizeDateString(quest.startDate || quest.createdAt || quest.dueDate || quest.completedAt);
    quest.endDate = normalizeDateString(quest.endDate || quest.dueDate || quest.startDate);
    quest.dueDate = quest.endDate;
  } else if (quest.scheduleType === "repeat") {
    quest.repeatType = normalizeRepeatType(quest.repeatType);
    quest.occurrenceDate = getRepeatOccurrenceDate(quest);
    quest.dueDate = quest.occurrenceDate;
  } else {
    quest.dueDate = normalizeDateString(quest.dueDate || quest.completedAt);
  }

  if (typeof quest.createdAt === "string" && quest.createdAt !== "") {
    quest.createdAt = normalizeDateString(quest.createdAt);
  } else if (quest.startDate) {
    quest.createdAt = quest.startDate;
  } else {
    quest.createdAt = quest.dueDate;
  }
  quest.completedAt = normalizeDateString(quest.completedAt || quest.dueDate);

  if (typeof quest.completedTime !== "string" || quest.completedTime === "") {
    quest.completedTime = getCurrentTime();
  }

  return quest;
}

function ensureMissedQuestDates(quest) {
  if (quest === null || typeof quest !== "object") {
    return quest;
  }

  quest.scheduleType = normalizeScheduleType(quest.scheduleType);

  if (quest.scheduleType === "range") {
    quest.startDate = normalizeDateString(quest.startDate || quest.createdAt || quest.dueDate || quest.missedAt);
    quest.endDate = normalizeDateString(quest.endDate || quest.dueDate || quest.startDate);
    quest.dueDate = quest.endDate;
  } else if (quest.scheduleType === "repeat") {
    quest.repeatType = normalizeRepeatType(quest.repeatType);
    quest.occurrenceDate = getRepeatOccurrenceDate(quest);
    quest.dueDate = quest.occurrenceDate;
  } else {
    quest.dueDate = normalizeDateString(quest.dueDate);
  }

  if (typeof quest.createdAt === "string" && quest.createdAt !== "") {
    quest.createdAt = normalizeDateString(quest.createdAt);
  } else if (quest.startDate) {
    quest.createdAt = quest.startDate;
  } else {
    quest.createdAt = quest.dueDate;
  }
  quest.missedAt = normalizeDateString(quest.missedAt || quest.failedDate || quest.dueDate);

  return quest;
}

// ================================
// streak / dailyRecords 처리
// ================================
function createDailyRecord(dateString) {
  return {
    date: dateString,
    plannedCount: 0,
    completedCount: 0,
    remainingCount: 0,
    missedCount: 0,
    status: "pending"
  };
}

function getOrCreateDailyRecord(recordMap, dateString) {
  var normalizedDate = normalizeDateString(dateString);

  if (recordMap[normalizedDate] === undefined) {
    recordMap[normalizedDate] = createDailyRecord(normalizedDate);
  }

  return recordMap[normalizedDate];
}

function increaseDailyRecordCount(recordMap, dateString, key) {
  var record = getOrCreateDailyRecord(recordMap, dateString);
  record[key] = record[key] + 1;
}

function addPlannedCountsForDateRange(recordMap, startDate, endDate, remainingDate) {
  var currentDate = normalizeDateString(startDate);
  var normalizedEndDate = normalizeDateString(endDate);
  var normalizedRemainingDate = null;

  if (typeof remainingDate === "string" && remainingDate !== "") {
    normalizedRemainingDate = normalizeDateString(remainingDate);
  }

  while (currentDate <= normalizedEndDate) {
    increaseDailyRecordCount(recordMap, currentDate, "plannedCount");

    if (normalizedRemainingDate !== null && currentDate <= normalizedRemainingDate) {
      increaseDailyRecordCount(recordMap, currentDate, "remainingCount");
    }

    currentDate = getOffsetDateString(currentDate, 1);
  }
}

function rebuildDailyRecords() {
  var recordMap = {};
  var today = getTodayString();
  var i;

  for (i = 0; i < questList.length; i++) {
    var activeQuest = ensureQuestDates(questList[i]);

    if (activeQuest.scheduleType === "range") {
      if (activeQuest.startDate <= today) {
        var rangeEndDate = activeQuest.endDate;

        if (rangeEndDate > today) {
          rangeEndDate = today;
        }

        addPlannedCountsForDateRange(
          recordMap,
          activeQuest.startDate,
          rangeEndDate,
          rangeEndDate
        );
      }
    } else if (activeQuest.scheduleType === "repeat") {
      if (
        isQuestPlannedForDate(activeQuest, today) === true &&
        isQuestCompletedOnDate(activeQuest, today) === false &&
        isQuestMissedOnDate(activeQuest, today) === false
      ) {
        increaseDailyRecordCount(recordMap, today, "plannedCount");
        increaseDailyRecordCount(recordMap, today, "remainingCount");
      }
    } else {
      increaseDailyRecordCount(recordMap, activeQuest.dueDate, "plannedCount");
      increaseDailyRecordCount(recordMap, activeQuest.dueDate, "remainingCount");
    }
  }

  for (i = 0; i < completedQuestList.length; i++) {
    var completedQuest = ensureCompletedQuestDates(completedQuestList[i]);

    if (completedQuest.scheduleType === "range") {
      addPlannedCountsForDateRange(
        recordMap,
        completedQuest.startDate,
        completedQuest.completedAt,
        null
      );
      increaseDailyRecordCount(recordMap, completedQuest.completedAt, "completedCount");
    } else if (completedQuest.scheduleType === "repeat") {
      var completedOccurrenceDate = getRepeatOccurrenceDate(completedQuest);
      increaseDailyRecordCount(recordMap, completedOccurrenceDate, "plannedCount");
      increaseDailyRecordCount(recordMap, completedOccurrenceDate, "completedCount");
    } else {
      increaseDailyRecordCount(recordMap, completedQuest.dueDate, "plannedCount");
      increaseDailyRecordCount(recordMap, completedQuest.dueDate, "completedCount");
    }
  }

  for (i = 0; i < missedQuestList.length; i++) {
    var missedQuest = ensureMissedQuestDates(missedQuestList[i]);

    if (missedQuest.scheduleType === "range") {
      addPlannedCountsForDateRange(
        recordMap,
        missedQuest.startDate,
        missedQuest.endDate,
        null
      );
      increaseDailyRecordCount(recordMap, missedQuest.endDate, "missedCount");
    } else if (missedQuest.scheduleType === "repeat") {
      var missedOccurrenceDate = getRepeatOccurrenceDate(missedQuest);
      increaseDailyRecordCount(recordMap, missedOccurrenceDate, "plannedCount");
      increaseDailyRecordCount(recordMap, missedOccurrenceDate, "missedCount");
    } else {
      increaseDailyRecordCount(recordMap, missedQuest.dueDate, "plannedCount");
      increaseDailyRecordCount(recordMap, missedQuest.dueDate, "missedCount");
    }
  }

  var recordDates = Object.keys(recordMap);

  for (i = 0; i < recordDates.length; i++) {
    var record = recordMap[recordDates[i]];

    if (record.remainingCount > 0) {
      if (isPastDate(record.date) === true) {
        record.status = "failed";
      } else {
        record.status = "pending";
      }
    } else if (record.missedCount > 0) {
      record.status = "failed";
    } else if (record.completedCount > 0) {
      record.status = "success";
    } else {
      record.status = "pending";
    }
  }

  dailyRecords = recordMap;
}

function getDailyRecord(dateString) {
  var normalizedDate = normalizeDateString(dateString);

  if (Object.prototype.hasOwnProperty.call(dailyRecords, normalizedDate)) {
    return dailyRecords[normalizedDate];
  }

  return null;
}

function getLatestSuccessDateFromRecords() {
  var recordDates = Object.keys(dailyRecords).sort();
  var latestSuccessDate = null;
  var today = getTodayString();

  for (var i = 0; i < recordDates.length; i++) {
    if (
      recordDates[i] <= today &&
      dailyRecords[recordDates[i]].status === "success"
    ) {
      latestSuccessDate = recordDates[i];
    }
  }

  return latestSuccessDate;
}

function getConsecutiveSuccessCount(endDateString) {
  var successCount = 0;
  var currentDate = endDateString;

  while (currentDate !== null) {
    var currentRecord = getDailyRecord(currentDate);

    if (currentRecord === null || currentRecord.status !== "success") {
      break;
    }

    successCount = successCount + 1;
    currentDate = getOffsetDateString(currentDate, -1);
  }

  return successCount;
}

function syncStreakFromDailyRecords() {
  var today = getTodayString();
  var todayRecord = getDailyRecord(today);

  if (
    lastSuccessDate === today &&
    todayRecord !== null &&
    todayRecord.status === "pending"
  ) {
    return;
  }

  var latestSuccessDate = getLatestSuccessDateFromRecords();

  if (latestSuccessDate === null) {
    streakDays = 0;
    lastSuccessDate = null;
    return;
  }

  lastSuccessDate = latestSuccessDate;

  if (getDateDiff(latestSuccessDate, today) > 1) {
    streakDays = 0;
    return;
  }

  streakDays = getConsecutiveSuccessCount(latestSuccessDate);
}

// ================================
// 하지 못한 퀘스트 처리
// ================================
function addMissedQuestRecord(record) {
  var normalizedRecord = ensureMissedQuestDates(record);

  for (var i = 0; i < missedQuestList.length; i++) {
    var currentRecord = ensureMissedQuestDates(missedQuestList[i]);

    if (normalizedRecord.scheduleType === "repeat") {
      if (
        currentRecord.scheduleType === "repeat" &&
        String(currentRecord.originalQuestId) === String(normalizedRecord.originalQuestId) &&
        getRepeatOccurrenceDate(currentRecord) === getRepeatOccurrenceDate(normalizedRecord)
      ) {
        return false;
      }
    } else if (String(currentRecord.id) === String(normalizedRecord.id)) {
      return false;
    }
  }

  missedQuestList.unshift(normalizedRecord);
  return true;
}

function addRepeatMissedOccurrence(quest, occurrenceDate, failedDate) {
  ensureQuestDates(quest);
  addUniqueDateValue(quest.missedDates, occurrenceDate);

  return addMissedQuestRecord({
    id: "repeat-missed-" + quest.id + "-" + occurrenceDate,
    originalQuestId: quest.id,
    title: quest.title,
    difficulty: quest.difficulty,
    category: quest.category,
    exp: quest.exp,
    damage: quest.damage,
    scheduleType: "repeat",
    startDate: quest.startDate,
    repeatType: quest.repeatType,
    dueDate: occurrenceDate,
    occurrenceDate: occurrenceDate,
    createdAt: quest.createdAt,
    missedAt: failedDate,
    failedDate: failedDate
  });
}

function movePastQuestsToMissed() {
  var today = getTodayString();
  var moved = false;
  var remainingQuests = [];

  for (var i = 0; i < questList.length; i++) {
    var quest = ensureQuestDates(questList[i]);

    if (quest.scheduleType === "repeat") {
      var scanDate = quest.startDate;
      var yesterday = getOffsetDateString(today, -1);

      while (scanDate <= yesterday) {
        if (
          isQuestPlannedForDate(quest, scanDate) === true &&
          isQuestCompletedOnDate(quest, scanDate) === false &&
          isQuestMissedOnDate(quest, scanDate) === false
        ) {
          if (addRepeatMissedOccurrence(quest, scanDate, today) === true) {
            moved = true;
          }
        }

        scanDate = getOffsetDateString(scanDate, 1);
      }

      remainingQuests.push(quest);
    } else if (quest.scheduleType === "range" && isPastDate(quest.endDate) === true) {
      if (addMissedQuestRecord({
        id: quest.id,
        title: quest.title,
        difficulty: quest.difficulty,
        category: quest.category,
        exp: quest.exp,
        damage: quest.damage,
        scheduleType: "range",
        startDate: quest.startDate,
        endDate: quest.endDate,
        dueDate: quest.endDate,
        createdAt: quest.createdAt,
        missedAt: today,
        failedDate: today
      }) === true) {
        moved = true;
      }
    } else if (quest.scheduleType === "single" && isPastDate(quest.dueDate) === true) {
      if (addMissedQuestRecord({
        id: quest.id,
        title: quest.title,
        difficulty: quest.difficulty,
        category: quest.category,
        exp: quest.exp,
        damage: quest.damage,
        scheduleType: "single",
        dueDate: quest.dueDate,
        createdAt: quest.createdAt,
        missedAt: today,
        failedDate: today
      }) === true) {
        moved = true;
      }
    } else {
      remainingQuests.push(quest);
    }
  }

  questList = remainingQuests;

  return moved;
}

function updateStreakOnDailySuccess() {
  var today = getTodayString();

  if (lastSuccessDate === today) {
    return;
  }

  if (lastSuccessDate === null) {
    streakDays = 1;
  } else {
    var diffDay = getDateDiff(lastSuccessDate, today);

    if (diffDay === 1) {
      streakDays = streakDays + 1;
    } else {
      streakDays = 1;
    }
  }

  lastSuccessDate = today;
}

function checkTodayQuestSuccess() {
  var today = getTodayString();
  var todayRecord = getDailyRecord(today);

  if (todayRecord === null || todayRecord.plannedCount === 0) {
    return false;
  }

  if (
    todayRecord.completedCount > 0 &&
    todayRecord.remainingCount === 0 &&
    todayRecord.missedCount === 0
  ) {
    dailyRecords[today].status = "success";
    updateStreakOnDailySuccess();
    return true;
  }

  if (todayRecord.remainingCount > 0) {
    dailyRecords[today].status = "pending";
  }

  return false;
}

function checkStreakOnLoad() {
  syncStreakFromDailyRecords();
}

function refreshQuestData(options) {
  var settings = {};
  var movedPastQuests = movePastQuestsToMissed();

  if (options !== null && typeof options === "object") {
    settings = options;
  }

  rebuildDailyRecords();

  if (settings.syncStreakFromRecords === true || movedPastQuests === true) {
    checkStreakOnLoad();
  }

  checkTodayQuestSuccess();

  if (
    settings.save !== false &&
    (movedPastQuests === true || settings.syncStreakFromRecords === true)
  ) {
    saveData();
  }
}

function getActiveQuestsForDate(dateString) {
  var activeQuests = [];
  var normalizedDate = normalizeDateString(dateString);

  for (var i = 0; i < questList.length; i++) {
    var quest = ensureQuestDates(questList[i]);

    if (
      isQuestPlannedForDate(quest, normalizedDate) === true &&
      isQuestCompletedOnDate(quest, normalizedDate) === false &&
      isQuestMissedOnDate(quest, normalizedDate) === false
    ) {
      activeQuests.push(quest);
    }
  }

  return activeQuests;
}

function getTodayActiveQuests() {
  return getActiveQuestsForDate(getTodayString());
}

function getTodayQuestSummary() {
  var todayRecord = getDailyRecord(getTodayString());

  if (todayRecord === null) {
    return {
      plannedCount: 0,
      completedCount: 0,
      remainingCount: 0,
      missedCount: 0,
      status: "pending"
    };
  }

  return todayRecord;
}

function getTodayQuestStatusText() {
  var todayRecord = getTodayQuestSummary();

  if (todayRecord.status === "success") {
    return translate("todayQuestSuccess");
  }

  if (todayRecord.status === "failed") {
    return translate("todayQuestFailed");
  }

  return translate("todayQuestPending");
}

// ================================
// i18next 언어 처리
// ================================
function initializeI18n() {
  if (typeof i18next === "undefined") {
    applyLanguage();
    return;
  }

  i18next.init({
    lng: currentLanguage,
    fallbackLng: "ko",
    resources: resources
  }, function (error) {
    if (error) {
      console.warn("언어 데이터를 초기화하지 못했습니다.", error);
    }

    applyLanguage();
  });
}

function translate(key, options) {
  if (
    typeof i18next !== "undefined" &&
    i18next.isInitialized === true &&
    i18next.language === currentLanguage
  ) {
    return i18next.t(key, options);
  }

  var languageResource = resources[currentLanguage] || resources.ko;
  var text = languageResource.translation[key];

  if (typeof text !== "string") {
    text = resources.ko.translation[key];
  }

  if (typeof text !== "string") {
    return key;
  }

  if (options) {
    for (var optionName in options) {
      if (Object.prototype.hasOwnProperty.call(options, optionName)) {
        text = text.split("{{" + optionName + "}}").join(String(options[optionName]));
      }
    }
  }

  return text;
}

function applyLanguage() {
  document.documentElement.lang = currentLanguage;

  var textElements = document.querySelectorAll("[data-i18n]");

  for (var i = 0; i < textElements.length; i++) {
    if (textElements[i] === battleMessage && isBattleRunning === true) {
      continue;
    }

    var translationKey = textElements[i].getAttribute("data-i18n");
    textElements[i].textContent = translate(translationKey);
  }

  var placeholderElements = document.querySelectorAll("[data-i18n-placeholder]");

  for (var j = 0; j < placeholderElements.length; j++) {
    var placeholderKey = placeholderElements[j].getAttribute("data-i18n-placeholder");
    placeholderElements[j].setAttribute("placeholder", translate(placeholderKey));
  }

  for (var k = 0; k < languageButtons.length; k++) {
    var isActive = languageButtons[k].getAttribute("data-language") === currentLanguage;

    if (isActive === true) {
      languageButtons[k].classList.add("active");
      languageButtons[k].setAttribute("aria-pressed", "true");
    } else {
      languageButtons[k].classList.remove("active");
      languageButtons[k].setAttribute("aria-pressed", "false");
    }
  }

  updateQuestFormLanguage();
  renderPlayerProfile();
  renderUserInfoForm();

  if (monsterName !== null) {
    monsterName.textContent = getMonsterName(currentMonsterIndex);
  }

  if (monsterImage !== null) {
    monsterImage.alt = translate("monsterIdleAlt");
  }

  if (warriorImage !== null && isBattleRunning === false) {
    warriorImage.alt = translate("samuraiIdleAlt");
  }

  refreshQuestData({
    save: true
  });
  renderQuestList();
  renderCompletedQuestList();
  renderMissedQuestList();
  renderStats();
  updateDateTime();
}

function changeLanguage(event) {
  var selectedLanguage = event.currentTarget.getAttribute("data-language");

  if (selectedLanguage !== "ko" && selectedLanguage !== "en") {
    return;
  }

  currentLanguage = selectedLanguage;
  saveData();

  if (typeof i18next !== "undefined" && i18next.isInitialized === true) {
    i18next.changeLanguage(currentLanguage, function (error) {
      if (error) {
        console.warn("언어를 변경하지 못했습니다.", error);
      }

      applyLanguage();
    });
  } else {
    applyLanguage();
  }
}

function updateQuestFormLanguage() {
  if (editingQuestId === null) {
    questFormEyebrow.textContent = translate("formEyebrowAdd");
    questFormTitle.textContent = translate("formTitleAdd");
    questSubmitButton.textContent = translate("formSubmitAdd");
  } else {
    questFormEyebrow.textContent = translate("formEyebrowEdit");
    questFormTitle.textContent = translate("formTitleEdit");
    questSubmitButton.textContent = translate("formSubmitEdit");
  }
}

function createMetaBadge(className, text) {
  var badge = document.createElement("span");
  badge.className = "meta-badge " + className;
  badge.textContent = text;
  return badge;
}

function createQuestScheduleBadge(scheduleType) {
  var translationKey = "singleSchedule";

  if (scheduleType === "range") {
    translationKey = "rangeSchedule";
  } else if (scheduleType === "repeat") {
    translationKey = "repeatSchedule";
  }

  return createMetaBadge("quest-schedule-badge " + scheduleType, translate(translationKey));
}

function appendQuestScheduleMeta(metaElement, quest, listType) {
  if (metaElement === null || quest === null) {
    return;
  }

  var scheduleDetailText;

  if (listType === "completed") {
    ensureCompletedQuestDates(quest);
  } else if (listType === "missed") {
    ensureMissedQuestDates(quest);
  } else {
    ensureQuestDates(quest);
  }

  if (quest.scheduleType === "range") {
    metaElement.appendChild(createQuestScheduleBadge("range"));
    scheduleDetailText = quest.startDate + " ~ " + quest.endDate;
    metaElement.appendChild(createMetaBadge("badge-due", scheduleDetailText));
  } else if (quest.scheduleType === "repeat") {
    metaElement.appendChild(createQuestScheduleBadge("repeat"));
    scheduleDetailText = getRepeatTypeLabel(quest.repeatType);

    if (listType === "active") {
      scheduleDetailText += " · " + translate("autoAppear");
    }

    metaElement.appendChild(createMetaBadge("badge-due", scheduleDetailText));

    if (listType === "completed") {
      metaElement.appendChild(createMetaBadge(
        "badge-due",
        translate("occurrenceDate") + " " + getRepeatOccurrenceDate(quest)
      ));
    } else if (listType === "missed") {
      metaElement.appendChild(createMetaBadge(
        "badge-due",
        translate("failedOccurrenceDate") + " " + getRepeatOccurrenceDate(quest)
      ));
    }
  } else {
    metaElement.appendChild(createQuestScheduleBadge("single"));
    metaElement.appendChild(createMetaBadge(
      "badge-due",
      translate("planDate") + " " + quest.dueDate
    ));
  }

  if (quest.scheduleType === "repeat" && listType === "active") {
    var repeatDetailBadges = metaElement.querySelectorAll(".badge-due");

    if (repeatDetailBadges.length > 0) {
      var lastRepeatBadge = repeatDetailBadges[repeatDetailBadges.length - 1];
      lastRepeatBadge.textContent = lastRepeatBadge.textContent
        .split(" " + String.fromCharCode(51724) + " ")
        .join(" / ");
    }
  }

  if (listType === "missed") {
    metaElement.appendChild(createMetaBadge(
      "badge-missed",
      translate("missedAt", { date: quest.missedAt })
    ));
  }
}

function getDifficultyLabel(difficulty) {
  return translate(difficultyTranslationKeys[difficulty]);
}

function getCategoryLabel(category) {
  return translate(categoryTranslationKeys[category]);
}

// 현재 날짜 / 시간 표시
function updateDateTime() {
  var now = new Date();
  var dayNames = ["일요일", "월요일", "화요일", "수요일", "목요일", "금요일", "토요일"];

  if (currentLanguage === "en") {
    dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  }

  var hour = now.getHours();
  var minute = now.getMinutes();
  var second = now.getSeconds();

  if (hour < 10) {
    hour = "0" + hour;
  }

  if (minute < 10) {
    minute = "0" + minute;
  }

  if (second < 10) {
    second = "0" + second;
  }

  if (currentLanguage === "en") {
    currentDateTime.textContent =
      (now.getMonth() + 1) + "/" + now.getDate() + " " +
      dayNames[now.getDay()] + " " + hour + ":" + minute + ":" + second;
  } else {
    currentDateTime.textContent =
      (now.getMonth() + 1) + "월 " + now.getDate() + "일 " +
      dayNames[now.getDay()] + " " + hour + ":" + minute + ":" + second;
  }
}

function loadMonster(shouldResetHp) {
  if (shouldResetHp !== false) {
    monster.hp = 120;
    monster.maxHp = 120;
  }

  if (monsterName !== null) {
    monsterName.textContent = getMonsterName(currentMonsterIndex);
  }

  monsterImage.src = monsterIdleImage;
  monsterImage.alt = translate("monsterIdleAlt");
  updateMonsterHpView();
}

// 탭 전환
function changeTab(event) {
  var targetId = event.currentTarget.getAttribute("data-tab");

  for (var i = 0; i < tabButtons.length; i++) {
    tabButtons[i].classList.remove("active");
    tabButtons[i].setAttribute("aria-selected", "false");
  }

  for (var j = 0; j < tabContents.length; j++) {
    tabContents[j].classList.remove("active");
  }

  event.currentTarget.classList.add("active");
  event.currentTarget.setAttribute("aria-selected", "true");
  document.getElementById(targetId).classList.add("active");

  if (targetId === "statsTab") {
    renderCharts();
  }
}

function changeQuestView(event) {
  var targetId = event.currentTarget.getAttribute("data-quest-view");

  showQuestView(targetId);
}

function showQuestView(targetId) {
  for (var i = 0; i < questViews.length; i++) {
    questViews[i].classList.remove("active");
  }

  document.getElementById(targetId).classList.add("active");
}

function getFormDateMinimum(currentValue) {
  var today = getTodayString();

  if (
    editingQuestId !== null &&
    typeof currentValue === "string" &&
    currentValue !== "" &&
    normalizeDateString(currentValue) < today
  ) {
    return normalizeDateString(currentValue);
  }

  return today;
}

function syncQuestScheduleDateBounds() {
  var today = getTodayString();
  var dueDateValue = "";
  var startDateValue = "";

  if (questDueDateInput !== null) {
    dueDateValue = questDueDateInput.value;
  }

  if (questStartDateInput !== null) {
    startDateValue = questStartDateInput.value;
  }

  var dueMin = getFormDateMinimum(dueDateValue);
  var startMin = getFormDateMinimum(startDateValue);
  var endMin = today;

  if (questDueDateInput !== null) {
    questDueDateInput.min = dueMin;

    if (questDueDateInput.value === "" || normalizeDateString(questDueDateInput.value) < dueMin) {
      questDueDateInput.value = dueMin;
    }
  }

  if (questStartDateInput !== null) {
    questStartDateInput.min = startMin;

    if (questStartDateInput.value === "" || normalizeDateString(questStartDateInput.value) < startMin) {
      questStartDateInput.value = startMin;
    }
  }

  if (questStartDateInput !== null && questStartDateInput.value !== "") {
    var normalizedStartDate = normalizeDateString(questStartDateInput.value);

    if (normalizedStartDate > today) {
      endMin = normalizedStartDate;
    }
  }

  if (questEndDateInput !== null) {
    questEndDateInput.min = endMin;

    if (questEndDateInput.value === "" || normalizeDateString(questEndDateInput.value) < endMin) {
      questEndDateInput.value = endMin;
    }
  }
}

function syncQuestScheduleHelp(scheduleType) {
  if (questScheduleHelp === null) {
    return;
  }

  var helpKey = "singleHelp";

  if (scheduleType === "range") {
    helpKey = "rangeHelp";
  } else if (scheduleType === "repeat") {
    helpKey = "repeatHelp";
  }

  questScheduleHelp.setAttribute("data-i18n", helpKey);
  questScheduleHelp.textContent = translate(helpKey);
}

function syncQuestRepeatTypeButtons() {
  var selectedRepeatType = "";

  if (questRepeatTypeSelect !== null) {
    selectedRepeatType = questRepeatTypeSelect.value;
  }

  for (var i = 0; i < repeatCycleButtons.length; i++) {
    var isActiveButton = repeatCycleButtons[i].getAttribute("data-repeat-type") === selectedRepeatType;

    if (isActiveButton === true) {
      repeatCycleButtons[i].classList.add("active");
      repeatCycleButtons[i].setAttribute("aria-pressed", "true");
    } else {
      repeatCycleButtons[i].classList.remove("active");
      repeatCycleButtons[i].setAttribute("aria-pressed", "false");
    }
  }
}

function changeQuestRepeatTypeByButton(event) {
  if (questRepeatTypeSelect === null) {
    return;
  }

  var selectedRepeatType = event.currentTarget.getAttribute("data-repeat-type");

  if (
    selectedRepeatType !== "daily" &&
    selectedRepeatType !== "weekly" &&
    selectedRepeatType !== "monthly"
  ) {
    return;
  }

  questRepeatTypeSelect.value = selectedRepeatType;
  syncQuestRepeatTypeButtons();
}

function changeQuestScheduleTypeByButton(event) {
  if (questScheduleTypeSelect === null) {
    return;
  }

  var selectedScheduleType = event.currentTarget.getAttribute("data-schedule-type");

  if (scheduleTypeInfo[selectedScheduleType] !== true) {
    return;
  }

  questScheduleTypeSelect.value = selectedScheduleType;
  changeQuestScheduleType();
}

function changeQuestScheduleType() {
  var scheduleType = "single";

  if (questScheduleTypeSelect !== null) {
    scheduleType = normalizeScheduleType(questScheduleTypeSelect.value);
    questScheduleTypeSelect.value = scheduleType;
  }

  for (var i = 0; i < scheduleTypeButtons.length; i++) {
    var isActiveButton = scheduleTypeButtons[i].getAttribute("data-schedule-type") === scheduleType;

    if (isActiveButton === true) {
      scheduleTypeButtons[i].classList.add("active");
      scheduleTypeButtons[i].setAttribute("aria-pressed", "true");
    } else {
      scheduleTypeButtons[i].classList.remove("active");
      scheduleTypeButtons[i].setAttribute("aria-pressed", "false");
    }
  }

  if (questDueDateRow !== null) {
    questDueDateRow.hidden = scheduleType !== "single";
  }

  if (questStartDateRow !== null) {
    questStartDateRow.hidden = scheduleType === "single";
  }

  if (questEndDateRow !== null) {
    questEndDateRow.hidden = scheduleType !== "range";
  }

  if (questRepeatTypeRow !== null) {
    questRepeatTypeRow.hidden = scheduleType !== "repeat";
  }

  if (repeatInfoBox !== null) {
    repeatInfoBox.hidden = scheduleType !== "repeat";
  }

  syncQuestScheduleHelp(scheduleType);
  syncQuestRepeatTypeButtons();
  syncQuestScheduleDateBounds();
}

function setQuestDueDateDefault() {
  var today = getTodayString();

  if (questScheduleTypeSelect !== null && scheduleTypeInfo[questScheduleTypeSelect.value] !== true) {
    questScheduleTypeSelect.value = "single";
  }

  if (questDueDateInput !== null) {
    questDueDateInput.value = today;
  }

  if (questStartDateInput !== null) {
    questStartDateInput.value = today;
  }

  if (questEndDateInput !== null) {
    questEndDateInput.value = today;
  }

  if (questRepeatTypeSelect !== null && editingQuestId === null) {
    questRepeatTypeSelect.value = "";
  }

  changeQuestScheduleType();
}

function openQuestFormForAdd() {
  editingQuestId = null;
  questForm.reset();
  setQuestDueDateDefault();
  updateQuestFormLanguage();
  openQuestForm();
}

function openQuestFormForEdit(questId) {
  if (isBattleRunning === true) {
    alert(translate("editDuringBattle"));
    return;
  }

  var quest = findQuestById(questId);

  if (quest === null) {
    return;
  }

  editingQuestId = quest.id;
  ensureQuestDates(quest);
  questTitleInput.value = quest.title;
  questDifficultySelect.value = quest.difficulty;
  questCategorySelect.value = quest.category;
  if (questScheduleTypeSelect !== null) {
    questScheduleTypeSelect.value = quest.scheduleType;
  }
  if (questDueDateInput !== null) {
    questDueDateInput.value = normalizeDateString(quest.dueDate);
  }
  if (questStartDateInput !== null) {
    questStartDateInput.value = normalizeDateString(quest.startDate || quest.dueDate);
  }
  if (questEndDateInput !== null) {
    questEndDateInput.value = normalizeDateString(quest.endDate || quest.startDate || quest.dueDate);
  }
  if (questRepeatTypeSelect !== null) {
    if (quest.scheduleType === "repeat") {
      questRepeatTypeSelect.value = quest.repeatType;
    } else {
      questRepeatTypeSelect.value = "";
    }
  }
  changeQuestScheduleType();
  updateQuestFormLanguage();
  openQuestForm();
}

function openQuestForm() {
  questFormModal.classList.add("open");
  questFormModal.setAttribute("aria-hidden", "false");
  questTitleInput.focus();
}

function closeQuestForm() {
  questFormModal.classList.remove("open");
  questFormModal.setAttribute("aria-hidden", "true");
  questForm.reset();
  if (questScheduleTypeSelect !== null) {
    questScheduleTypeSelect.value = "single";
  }
  if (questRepeatTypeSelect !== null) {
    questRepeatTypeSelect.value = "";
  }
  setQuestDueDateDefault();
  editingQuestId = null;
}

// ================================
// 설정 처리
// ================================
function saveUserInfo() {
  var nameValue = "";

  if (samuraiNameInput !== null) {
    nameValue = samuraiNameInput.value.trim();
  }

  if (nameValue !== "") {
    player.name = nameValue;
  } else {
    player.name = getDefaultPlayerName(currentLanguage);
  }

  renderPlayerProfile();
  renderUserInfoForm();
  saveData();
  alert(translate("userInfoSaved"));
}

function changeAnimationSetting() {
  gameSettings.animation = animationToggle.checked;
  applyGameSettings();
  saveData();
}

// 다크모드 적용
function changeDarkModeSetting() {
  gameSettings.darkMode = darkModeToggle.checked;
  applyGameSettings();
  renderStats();
  saveData();
}

function applyGameSettings() {
  animationToggle.checked = gameSettings.animation;
  darkModeToggle.checked = gameSettings.darkMode;

  if (gameSettings.animation === true) {
    document.body.classList.remove("effects-off");
  } else {
    document.body.classList.add("effects-off");
  }

  if (gameSettings.darkMode === true) {
    document.body.classList.add("dark-mode");
  } else {
    document.body.classList.remove("dark-mode");
  }
}

// ================================
// localStorage 저장 / 불러오기
// ================================
function saveData() {
  var data = {
    questList: questList,
    completedQuestList: completedQuestList,
    missedQuestList: missedQuestList,
    dailyRecords: dailyRecords,
    timelineList: timelineList,
    currentLanguage: currentLanguage,
    player: {
      level: player.level,
      exp: player.exp,
      name: player.name,
      completedCount: completedCount,
      streakDays: streakDays,
      lastSuccessDate: lastSuccessDate
    },
    currentMonster: {
      index: currentMonsterIndex,
      hp: monster.hp,
      maxHp: monster.maxHp
    },
    battleStats: {
      defeatedMonsterCount: defeatedMonsterCount,
      totalDamage: totalDamage
    },
    settings: gameSettings
  };

  try {
    localStorage.setItem(storageKey, JSON.stringify(data));
  } catch (error) {
    console.warn("모험 데이터를 저장하지 못했습니다.", error);
  }
}

function loadData() {
  var savedData;

  try {
    savedData = localStorage.getItem(storageKey);

    if (savedData === null) {
      ensurePlayerProfileDefaults();
      applyGameSettings();
      return;
    }

    var data = JSON.parse(savedData);

    if (data === null || typeof data !== "object") {
      ensurePlayerProfileDefaults();
      applyGameSettings();
      return;
    }

    if (data.currentLanguage === "ko" || data.currentLanguage === "en") {
      currentLanguage = data.currentLanguage;
    }

    if (Array.isArray(data.questList)) {
      var loadedQuests = [];

      for (var i = 0; i < data.questList.length; i++) {
        var savedQuest = data.questList[i];

        if (
          savedQuest !== null &&
          typeof savedQuest === "object" &&
          (typeof savedQuest.id === "number" || typeof savedQuest.id === "string") &&
          typeof savedQuest.title === "string" &&
          difficultyInfo[savedQuest.difficulty] &&
          categoryInfo[savedQuest.category]
        ) {
          var loadedQuest = {
            id: savedQuest.id,
            title: savedQuest.title,
            difficulty: savedQuest.difficulty,
            category: savedQuest.category,
            scheduleType: inferStoredScheduleType(savedQuest),
            exp: difficultyInfo[savedQuest.difficulty].exp,
            damage: difficultyInfo[savedQuest.difficulty].damage,
            dueDate: normalizeDateString(savedQuest.dueDate || savedQuest.startDate || getTodayString()),
            createdAt: ""
          };

          if (typeof savedQuest.createdAt === "string") {
            loadedQuest.createdAt = normalizeDateString(savedQuest.createdAt);
          } else {
            loadedQuest.createdAt = normalizeDateString(savedQuest.dueDate || savedQuest.startDate || getTodayString());
          }

          if (loadedQuest.scheduleType === "range") {
            loadedQuest.startDate = normalizeDateString(savedQuest.startDate || savedQuest.dueDate || getTodayString());
            loadedQuest.endDate = normalizeDateString(savedQuest.endDate || savedQuest.dueDate || loadedQuest.startDate);
          } else if (loadedQuest.scheduleType === "repeat") {
            loadedQuest.startDate = normalizeDateString(savedQuest.startDate || savedQuest.dueDate || getTodayString());
            loadedQuest.repeatType = normalizeRepeatType(savedQuest.repeatType);
            loadedQuest.completedDates = normalizeDateList(savedQuest.completedDates);
            loadedQuest.missedDates = normalizeDateList(savedQuest.missedDates);
          }

          loadedQuests.push(ensureQuestDates(loadedQuest));
        }
      }

      questList = loadedQuests;
    }

    if (Array.isArray(data.completedQuestList)) {
      var loadedCompletedQuests = [];

      for (var j = 0; j < data.completedQuestList.length; j++) {
        var savedCompletedQuest = data.completedQuestList[j];

        if (
          savedCompletedQuest !== null &&
          typeof savedCompletedQuest === "object" &&
          (typeof savedCompletedQuest.id === "number" || typeof savedCompletedQuest.id === "string") &&
          typeof savedCompletedQuest.title === "string" &&
          difficultyInfo[savedCompletedQuest.difficulty] &&
          categoryInfo[savedCompletedQuest.category] &&
          typeof savedCompletedQuest.completedTime === "string"
        ) {
          var loadedCompletedQuest = {
            id: savedCompletedQuest.id,
            title: savedCompletedQuest.title,
            difficulty: savedCompletedQuest.difficulty,
            category: savedCompletedQuest.category,
            scheduleType: inferStoredScheduleType(savedCompletedQuest),
            dueDate: normalizeDateString(savedCompletedQuest.dueDate || savedCompletedQuest.completedAt),
            createdAt: "",
            completedTime: savedCompletedQuest.completedTime,
            completedAt: ""
          };

          if (typeof savedCompletedQuest.createdAt === "string") {
            loadedCompletedQuest.createdAt = normalizeDateString(savedCompletedQuest.createdAt);
          } else {
            loadedCompletedQuest.createdAt = normalizeDateString(savedCompletedQuest.dueDate || savedCompletedQuest.completedAt);
          }

          if (typeof savedCompletedQuest.completedAt === "string") {
            loadedCompletedQuest.completedAt = normalizeDateString(savedCompletedQuest.completedAt);
          } else {
            loadedCompletedQuest.completedAt = getTodayString();
          }

          if (
            typeof savedCompletedQuest.originalQuestId === "number" ||
            typeof savedCompletedQuest.originalQuestId === "string"
          ) {
            loadedCompletedQuest.originalQuestId = savedCompletedQuest.originalQuestId;
          }

          if (loadedCompletedQuest.scheduleType === "range") {
            loadedCompletedQuest.startDate = normalizeDateString(savedCompletedQuest.startDate || savedCompletedQuest.createdAt || savedCompletedQuest.dueDate);
            loadedCompletedQuest.endDate = normalizeDateString(savedCompletedQuest.endDate || savedCompletedQuest.dueDate || loadedCompletedQuest.startDate);
          } else if (loadedCompletedQuest.scheduleType === "repeat") {
            loadedCompletedQuest.repeatType = normalizeRepeatType(savedCompletedQuest.repeatType);
            loadedCompletedQuest.occurrenceDate = normalizeDateString(savedCompletedQuest.occurrenceDate || savedCompletedQuest.dueDate || savedCompletedQuest.completedAt);
            loadedCompletedQuest.startDate = normalizeDateString(savedCompletedQuest.startDate || savedCompletedQuest.createdAt || loadedCompletedQuest.occurrenceDate);
          }

          loadedCompletedQuests.push(ensureCompletedQuestDates(loadedCompletedQuest));
        }
      }

      completedQuestList = loadedCompletedQuests;
    }

    if (Array.isArray(data.missedQuestList)) {
      var loadedMissedQuests = [];

      for (var k = 0; k < data.missedQuestList.length; k++) {
        var savedMissedQuest = data.missedQuestList[k];

        if (
          savedMissedQuest !== null &&
          typeof savedMissedQuest === "object" &&
          (typeof savedMissedQuest.id === "number" || typeof savedMissedQuest.id === "string") &&
          typeof savedMissedQuest.title === "string" &&
          difficultyInfo[savedMissedQuest.difficulty] &&
          categoryInfo[savedMissedQuest.category]
        ) {
          var loadedMissedQuest = {
            id: savedMissedQuest.id,
            title: savedMissedQuest.title,
            difficulty: savedMissedQuest.difficulty,
            category: savedMissedQuest.category,
            scheduleType: inferStoredScheduleType(savedMissedQuest),
            exp: difficultyInfo[savedMissedQuest.difficulty].exp,
            damage: difficultyInfo[savedMissedQuest.difficulty].damage,
            dueDate: normalizeDateString(savedMissedQuest.dueDate),
            createdAt: "",
            missedAt: normalizeDateString(savedMissedQuest.missedAt || savedMissedQuest.failedDate)
          };

          if (typeof savedMissedQuest.createdAt === "string") {
            loadedMissedQuest.createdAt = normalizeDateString(savedMissedQuest.createdAt);
          } else {
            loadedMissedQuest.createdAt = normalizeDateString(savedMissedQuest.dueDate);
          }

          if (
            typeof savedMissedQuest.originalQuestId === "number" ||
            typeof savedMissedQuest.originalQuestId === "string"
          ) {
            loadedMissedQuest.originalQuestId = savedMissedQuest.originalQuestId;
          }

          if (loadedMissedQuest.scheduleType === "range") {
            loadedMissedQuest.startDate = normalizeDateString(savedMissedQuest.startDate || savedMissedQuest.createdAt || savedMissedQuest.dueDate);
            loadedMissedQuest.endDate = normalizeDateString(savedMissedQuest.endDate || savedMissedQuest.dueDate || loadedMissedQuest.startDate);
          } else if (loadedMissedQuest.scheduleType === "repeat") {
            loadedMissedQuest.repeatType = normalizeRepeatType(savedMissedQuest.repeatType);
            loadedMissedQuest.occurrenceDate = normalizeDateString(savedMissedQuest.occurrenceDate || savedMissedQuest.dueDate || savedMissedQuest.missedAt);
            loadedMissedQuest.startDate = normalizeDateString(savedMissedQuest.startDate || savedMissedQuest.createdAt || loadedMissedQuest.occurrenceDate);
          }

          loadedMissedQuests.push(ensureMissedQuestDates(loadedMissedQuest));
        }
      }

      missedQuestList = loadedMissedQuests;
    }

    if (Array.isArray(data.timelineList)) {
      var loadedTimeline = [];

      for (var l = 0; l < data.timelineList.length && loadedTimeline.length < 30; l++) {
        var savedLog = data.timelineList[l];

        if (
          savedLog !== null &&
          typeof savedLog === "object" &&
          typeof savedLog.time === "string" &&
          typeof savedLog.text === "string" &&
          typeof savedLog.type === "string"
        ) {
          loadedTimeline.push(savedLog);
        }
      }

      timelineList = loadedTimeline;
    }

    if (data.dailyRecords !== null && typeof data.dailyRecords === "object") {
      dailyRecords = data.dailyRecords;
    }

    if (data.player !== null && typeof data.player === "object") {
      if (typeof data.player.level === "number" && isFinite(data.player.level) && data.player.level >= 1) {
        player.level = Math.floor(data.player.level);
      }

      if (typeof data.player.exp === "number" && isFinite(data.player.exp) && data.player.exp >= 0) {
        player.exp = data.player.exp;
      }

      if (typeof data.player.name === "string") {
        player.name = data.player.name;
      }

      if (typeof data.player.completedCount === "number" && isFinite(data.player.completedCount) && data.player.completedCount >= 0) {
        completedCount = Math.floor(data.player.completedCount);
      }

      if (typeof data.player.streakDays === "number" && isFinite(data.player.streakDays) && data.player.streakDays >= 0) {
        streakDays = Math.floor(data.player.streakDays);
      }

      if (typeof data.player.lastSuccessDate === "string" && data.player.lastSuccessDate !== "") {
        lastSuccessDate = normalizeDateString(data.player.lastSuccessDate);
      }
    }

    if (data.battleStats !== null && typeof data.battleStats === "object") {
      if (
        typeof data.battleStats.defeatedMonsterCount === "number" &&
        isFinite(data.battleStats.defeatedMonsterCount) &&
        data.battleStats.defeatedMonsterCount >= 0
      ) {
        defeatedMonsterCount = Math.floor(data.battleStats.defeatedMonsterCount);
      }

      if (
        typeof data.battleStats.totalDamage === "number" &&
        isFinite(data.battleStats.totalDamage) &&
        data.battleStats.totalDamage >= 0
      ) {
        totalDamage = data.battleStats.totalDamage;
      }
    }

    if (data.currentMonster !== null && typeof data.currentMonster === "object") {
      if (
        typeof data.currentMonster.index === "number" &&
        isFinite(data.currentMonster.index) &&
        data.currentMonster.index >= 0 &&
        data.currentMonster.index < monsterNames.length
      ) {
        currentMonsterIndex = Math.floor(data.currentMonster.index);
      }

      if (typeof data.currentMonster.maxHp === "number" && isFinite(data.currentMonster.maxHp) && data.currentMonster.maxHp > 0) {
        monster.maxHp = data.currentMonster.maxHp;
      }

      if (typeof data.currentMonster.hp === "number" && isFinite(data.currentMonster.hp)) {
        monster.hp = Math.max(0, Math.min(data.currentMonster.hp, monster.maxHp));
      }
    }

    if (monster.hp === 0) {
      currentMonsterIndex = (currentMonsterIndex + 1) % monsterNames.length;
      monster.hp = monster.maxHp;
    }

    ensurePlayerProfileDefaults();

    if (data.settings !== null && typeof data.settings === "object") {
      if (typeof data.settings.animation === "boolean") {
        gameSettings.animation = data.settings.animation;
      }

      if (typeof data.settings.darkMode === "boolean") {
        gameSettings.darkMode = data.settings.darkMode;
      }
    }
  } catch (error) {
    console.warn("저장된 모험 데이터를 불러오지 못했습니다.", error);
  }

  ensurePlayerProfileDefaults();
  completedCount = completedQuestList.length;
  applyGameSettings();
}

function isAllowedPastFormDate(selectedDate, originalDate) {
  var normalizedSelectedDate = normalizeDateString(selectedDate);

  if (isPastDate(normalizedSelectedDate) === false) {
    return true;
  }

  if (
    editingQuestId !== null &&
    typeof originalDate === "string" &&
    originalDate !== "" &&
    normalizeDateString(originalDate) === normalizedSelectedDate
  ) {
    return true;
  }

  return false;
}

// ================================
// 퀘스트 등록 / 완료 / 삭제
// ================================
function addQuest(event) {
  event.preventDefault();

  var title = questTitleInput.value.trim();
  var difficulty = questDifficultySelect.value;
  var category = questCategorySelect.value;
  var scheduleType = "single";

  if (questScheduleTypeSelect !== null) {
    scheduleType = normalizeScheduleType(questScheduleTypeSelect.value);
  }

  var dueDate = normalizeDateString(questDueDateInput.value || getTodayString());
  var startDate = normalizeDateString(questStartDateInput.value || getTodayString());
  var endDate = normalizeDateString(questEndDateInput.value || startDate);
  var repeatTypeValue = "";

  if (questRepeatTypeSelect !== null) {
    repeatTypeValue = questRepeatTypeSelect.value;
  }

  var repeatType = normalizeRepeatType(repeatTypeValue);
  var editingQuest = null;
  var originalDueDate = "";
  var originalStartDate = "";

  if (editingQuestId !== null) {
    editingQuest = findQuestById(editingQuestId);
  }

  if (editingQuest !== null && typeof editingQuest.dueDate === "string") {
    originalDueDate = editingQuest.dueDate;
  }

  if (editingQuest !== null && typeof editingQuest.startDate === "string") {
    originalStartDate = editingQuest.startDate;
  } else {
    originalStartDate = originalDueDate;
  }

  if (title === "") {
    alert(translate("titleRequired"));
    questTitleInput.focus();
    return;
  }

  if (difficulty === "") {
    alert(translate("difficultyRequired"));
    questDifficultySelect.focus();
    return;
  }

  if (category === "") {
    alert(translate("categoryRequired"));
    questCategorySelect.focus();
    return;
  }

  if (scheduleType === "single") {
    if (questDueDateInput.value === "") {
      alert(translate("dueDateRequired"));
      questDueDateInput.focus();
      return;
    }

    if (isAllowedPastFormDate(dueDate, originalDueDate) === false) {
      alert(translate("pastDateNotAllowed"));
      questDueDateInput.focus();
      return;
    }
  } else if (scheduleType === "range") {
    if (questStartDateInput.value === "") {
      alert(translate("startDateRequired"));
      questStartDateInput.focus();
      return;
    }

    if (questEndDateInput.value === "") {
      alert(translate("endDateRequired"));
      questEndDateInput.focus();
      return;
    }

    if (isAllowedPastFormDate(startDate, originalStartDate) === false) {
      alert(translate("pastDateNotAllowed"));
      questStartDateInput.focus();
      return;
    }

    if (endDate < startDate) {
      alert(translate("invalidDateRange"));
      questEndDateInput.focus();
      return;
    }
  } else {
    if (questStartDateInput.value === "") {
      alert(translate("startDateRequired"));
      questStartDateInput.focus();
      return;
    }

    if (isAllowedPastFormDate(startDate, originalStartDate) === false) {
      alert(translate("pastDateNotAllowed"));
      questStartDateInput.focus();
      return;
    }

    if (repeatTypeValue === "") {
      alert(translate("repeatTypeRequired"));
      questRepeatTypeSelect.focus();
      return;
    }
  }

  var quest;

  if (editingQuestId === null) {
    quest = {
      id: Date.now(),
      title: title,
      difficulty: difficulty,
      category: category,
      scheduleType: scheduleType,
      exp: difficultyInfo[difficulty].exp,
      damage: difficultyInfo[difficulty].damage,
      createdAt: getTodayString()
    };

    if (scheduleType === "range") {
      quest.startDate = startDate;
      quest.endDate = endDate;
      quest.dueDate = endDate;
    } else if (scheduleType === "repeat") {
      quest.startDate = startDate;
      quest.repeatType = repeatType;
      quest.completedDates = [];
      quest.missedDates = [];
      quest.dueDate = startDate;
    } else {
      quest.dueDate = dueDate;
    }

    questList.push(ensureQuestDates(quest));
    battleMessage.textContent = translate("questAdded");
  } else {
    quest = editingQuest;

    if (quest === null) {
      closeQuestForm();
      return;
    }

    quest.title = title;
    quest.difficulty = difficulty;
    quest.category = category;
    quest.scheduleType = scheduleType;
    quest.exp = difficultyInfo[difficulty].exp;
    quest.damage = difficultyInfo[difficulty].damage;

    if (typeof quest.createdAt === "string" && quest.createdAt !== "") {
      quest.createdAt = normalizeDateString(quest.createdAt);
    } else {
      quest.createdAt = getTodayString();
    }

    if (scheduleType === "range") {
      quest.startDate = startDate;
      quest.endDate = endDate;
      quest.dueDate = endDate;
      delete quest.repeatType;
      delete quest.completedDates;
      delete quest.missedDates;
    } else if (scheduleType === "repeat") {
      quest.startDate = startDate;
      quest.repeatType = repeatType;
      quest.completedDates = normalizeDateList(quest.completedDates);
      quest.missedDates = normalizeDateList(quest.missedDates);
      quest.dueDate = startDate;
      delete quest.endDate;
    } else {
      quest.dueDate = dueDate;
      delete quest.startDate;
      delete quest.endDate;
      delete quest.repeatType;
      delete quest.completedDates;
      delete quest.missedDates;
    }

    ensureQuestDates(quest);
    battleMessage.textContent = translate("questEdited");
  }

  refreshQuestData({
    save: false
  });
  renderQuestList();
  renderCompletedQuestList();
  renderMissedQuestList();
  updateStatus();
  saveData();
  closeQuestForm();
  showQuestView("activeQuestView");
}

function initializeQuestSortable() {
  if (typeof Sortable !== "function" || questListElement === null) {
    return;
  }

  questSortable = new Sortable(questListElement, {
    animation: 150,
    draggable: ".quest-item",
    filter: ".action-button",
    preventOnFilter: false,
    ghostClass: "drag-ghost",
    chosenClass: "drag-chosen",
    dragClass: "dragging-card",
    disabled: isBattleRunning,
    onEnd: function (event) {
      if (event.oldIndex === event.newIndex) {
        return;
      }

      syncQuestOrderFromDom();
    }
  });

  updateQuestSortableState();
}

function syncQuestOrderFromDom() {
  var activeQuestList = getTodayActiveQuests();
  var orderedActiveQuests = [];
  var activeQuestById = {};
  var questItems = questListElement.children;
  var questId;
  var i;

  for (i = 0; i < activeQuestList.length; i++) {
    activeQuestById[String(activeQuestList[i].id)] = activeQuestList[i];
  }

  for (i = 0; i < questItems.length; i++) {
    questId = questItems[i].getAttribute("data-id");

    if (activeQuestById[questId]) {
      orderedActiveQuests.push(activeQuestById[questId]);
    }
  }

  if (orderedActiveQuests.length !== activeQuestList.length) {
    return;
  }

  var reorderedQuestList = [];
  var remainingActiveQuests = orderedActiveQuests.slice();

  for (i = 0; i < questList.length; i++) {
    if (activeQuestById[String(questList[i].id)]) {
      reorderedQuestList.push(remainingActiveQuests.shift());
    } else {
      reorderedQuestList.push(questList[i]);
    }
  }

  questList = reorderedQuestList;
  renderQuestList();
  updateStatus();
  saveData();
}

function updateQuestSortableState() {
  var shouldLock;

  if (questSortable === null) {
    return;
  }

  shouldLock = isBattleRunning === true || getTodayActiveQuests().length < 2;
  questSortable.option("disabled", shouldLock);

  if (shouldLock === true) {
    questListElement.classList.add("quest-list-locked");
  } else {
    questListElement.classList.remove("quest-list-locked");
  }
}

// ================================
// 화면 렌더링
// ================================
function renderQuestList() {
  refreshQuestData({
    save: true
  });
  var activeQuestList = getTodayActiveQuests();
  var today = getTodayString();
  var hasTodayPlannedQuest = false;
  questListElement.innerHTML = "";
  remainingQuestValue.textContent = activeQuestList.length;

  for (var i = 0; i < questList.length; i++) {
    if (isQuestPlannedForDate(questList[i], today) === true) {
      hasTodayPlannedQuest = true;
      break;
    }
  }

  if (activeQuestList.length === 0) {
    if (questList.length > 0 && hasTodayPlannedQuest === false) {
      emptyQuestMessage.textContent = translate("noQuestsPlannedToday");
    } else {
      emptyQuestMessage.textContent = translate("emptyActiveQuests");
    }

    emptyQuestMessage.style.display = "block";
    updateQuestSortableState();
    return;
  }

  emptyQuestMessage.style.display = "none";

  for (var j = 0; j < activeQuestList.length; j++) {
    questListElement.appendChild(createQuestItem(activeQuestList[j]));
  }

  updateQuestSortableState();
}

function createQuestItem(quest) {
  ensureQuestDates(quest);

  var item = document.createElement("li");
  item.className = "quest-item";
  item.setAttribute("data-id", String(quest.id));

  var top = document.createElement("div");
  top.className = "quest-top";

  var title = document.createElement("h3");
  title.className = "quest-title";
  title.textContent = quest.title;

  var reward = document.createElement("p");
  reward.className = "quest-reward";
  reward.textContent = "+" + quest.exp + " EXP / " + quest.damage + " DMG";

  top.appendChild(title);
  top.appendChild(reward);

  var meta = document.createElement("div");
  meta.className = "quest-meta";

  var difficultyBadge = document.createElement("span");
  difficultyBadge.className = "meta-badge " + difficultyInfo[quest.difficulty].className;
  difficultyBadge.textContent = getDifficultyLabel(quest.difficulty);

  var categoryBadge = document.createElement("span");
  categoryBadge.className = "meta-badge badge-category";
  categoryBadge.textContent = getCategoryLabel(quest.category);

  meta.appendChild(difficultyBadge);
  meta.appendChild(categoryBadge);
  appendQuestScheduleMeta(meta, quest, "active");

  var bottom = document.createElement("div");
  bottom.className = "quest-bottom";

  var guide = document.createElement("p");
  guide.className = "quest-guide";
  guide.textContent = translate("questGuide");

  var actions = document.createElement("div");
  actions.className = "quest-actions";

  var completeButton = document.createElement("button");
  completeButton.className = "action-button complete-button";
  completeButton.textContent = translate("complete");
  completeButton.disabled = isBattleRunning;
  completeButton.addEventListener("click", function () {
    startQuestBattle(quest.id);
  });

  var editButton = document.createElement("button");
  editButton.className = "action-button edit-button";
  editButton.textContent = translate("edit");
  editButton.disabled = isBattleRunning;
  editButton.addEventListener("click", function () {
    openQuestFormForEdit(quest.id);
  });

  var deleteButton = document.createElement("button");
  deleteButton.className = "action-button delete-button";
  deleteButton.textContent = translate("delete");
  deleteButton.disabled = isBattleRunning;
  deleteButton.addEventListener("click", function () {
    deleteQuest(quest.id);
  });

  actions.appendChild(completeButton);
  actions.appendChild(editButton);
  actions.appendChild(deleteButton);
  bottom.appendChild(guide);
  bottom.appendChild(actions);
  item.appendChild(top);
  item.appendChild(meta);
  item.appendChild(bottom);

  return item;
}

function renderCompletedQuestList() {
  completedQuestListElement.innerHTML = "";

  if (completedQuestList.length === 0) {
    emptyCompletedQuestMessage.style.display = "block";
    return;
  }

  emptyCompletedQuestMessage.style.display = "none";

  for (var i = 0; i < completedQuestList.length; i++) {
    var quest = completedQuestList[i];
    ensureCompletedQuestDates(quest);
    var item = document.createElement("li");
    item.className = "completed-quest-item";

    var check = document.createElement("span");
    check.className = "completed-check";
    check.textContent = "✓";
    check.setAttribute("aria-hidden", "true");

    var info = document.createElement("div");
    info.className = "completed-quest-info";

    var title = document.createElement("h3");
    title.className = "completed-quest-title";
    title.textContent = quest.title;

    var meta = document.createElement("div");
    meta.className = "completed-quest-meta";

    var difficultyBadge = document.createElement("span");
    difficultyBadge.className = "meta-badge " + difficultyInfo[quest.difficulty].className;
    difficultyBadge.textContent = getDifficultyLabel(quest.difficulty);

    var categoryBadge = document.createElement("span");
    categoryBadge.className = "meta-badge badge-category";
    categoryBadge.textContent = getCategoryLabel(quest.category);

    var completedTime = document.createElement("span");
    completedTime.className = "completed-time";
    completedTime.textContent = translate("completedAt", {
      time: quest.completedAt + " " + quest.completedTime
    });

    meta.appendChild(difficultyBadge);
    meta.appendChild(categoryBadge);
    appendQuestScheduleMeta(meta, quest, "completed");
    info.appendChild(title);
    info.appendChild(meta);
    item.appendChild(check);
    item.appendChild(info);
    item.appendChild(completedTime);
    completedQuestListElement.appendChild(item);
  }
}

function renderMissedQuestList() {
  if (missedQuestListElement === null || emptyMissedQuestMessage === null) {
    return;
  }

  missedQuestListElement.innerHTML = "";

  if (missedQuestList.length === 0) {
    emptyMissedQuestMessage.style.display = "block";
    return;
  }

  emptyMissedQuestMessage.style.display = "none";

  for (var i = 0; i < missedQuestList.length; i++) {
    var quest = missedQuestList[i];
    ensureMissedQuestDates(quest);

    var item = document.createElement("li");
    item.className = "completed-quest-item missed-quest-item";

    var check = document.createElement("span");
    check.className = "completed-check missed-check";
    check.textContent = "✗";
    check.setAttribute("aria-hidden", "true");

    var info = document.createElement("div");
    info.className = "completed-quest-info";

    var title = document.createElement("h3");
    title.className = "completed-quest-title";
    title.textContent = quest.title;

    var meta = document.createElement("div");
    meta.className = "completed-quest-meta";

    var difficultyBadge = document.createElement("span");
    difficultyBadge.className = "meta-badge " + difficultyInfo[quest.difficulty].className;
    difficultyBadge.textContent = getDifficultyLabel(quest.difficulty);

    var categoryBadge = document.createElement("span");
    categoryBadge.className = "meta-badge badge-category";
    categoryBadge.textContent = getCategoryLabel(quest.category);

    meta.appendChild(difficultyBadge);
    meta.appendChild(categoryBadge);
    appendQuestScheduleMeta(meta, quest, "missed");

    info.appendChild(title);
    info.appendChild(meta);
    item.appendChild(check);
    item.appendChild(info);
    missedQuestListElement.appendChild(item);
  }
}

// ================================
// 전투 / 수련 처리
// ================================
function startQuestBattle(questId) {
  if (isBattleRunning === true) {
    alert(translate("battleInProgress"));
    return;
  }

  var quest = findQuestById(questId);

  if (quest === null) {
    return;
  }

  ensureQuestDates(quest);

  if (quest.scheduleType === "repeat" && isQuestCompletedOnDate(quest, getTodayString()) === true) {
    alert(translate("repeatAlreadyCompleted"));
    return;
  }

  var attack = difficultyInfo[quest.difficulty];
  isBattleRunning = true;
  renderQuestList();
  battleMessage.textContent = translate("battleAttackStart", {
    title: quest.title
  });

  if (gameSettings.animation === false) {
    battleStage.classList.add("dummy-hit");
    var quickDefeat = resolveQuestBattle(quest);

    if (quickDefeat === true) {
      monsterImage.src = monsterDeadImage;
      monsterImage.alt = translate("dummyBrokenAlt");
      finishMonsterDefeat(800);
    } else {
      setTimeout(function () {
        finishNormalBattle();
      }, 350);
    }
    return;
  }

  attackWord.textContent = attack.effectText;
  damageMark.textContent = "-" + attack.damage;
  warriorImage.src = attack.attackImage;
  warriorImage.alt = translate("samuraiAttackAlt", {
    difficulty: getDifficultyLabel(quest.difficulty)
  });
  battleStage.classList.add("battle-active");

  if (typeof attack.effectImage === "string" && attack.effectImage !== "") {
    attackEffect.src = attack.effectImage;
    attackEffect.classList.add("show-effect");
  } else {
    attackEffect.classList.remove("show-effect");
  }

  attackWord.classList.add("show-word");

  if (quest.difficulty === "hard") {
    battleStage.classList.add("hard-shake");
  }

  setTimeout(function () {
    monsterImage.src = monsterHitImage;
    monsterImage.classList.add("monster-hit");
    battleStage.classList.add("dummy-hit");
    damageMark.classList.add("show-damage");

    var monsterDefeated = resolveQuestBattle(quest);

    if (monsterDefeated === true) {
      setTimeout(function () {
        monsterImage.src = monsterDeadImage;
        monsterImage.alt = translate("dummyBrokenAlt");
        monsterImage.classList.add("monster-dead");
      }, 250);

      finishMonsterDefeat(1850);
    } else {
      setTimeout(function () {
        finishNormalBattle();
      }, 800);
    }
  }, 420);

  setTimeout(function () {
    clearBattleEffects();
  }, 1100);
}

// 전투 결과 반영
function createCompletedQuestRecord(quest, completedDate) {
  ensureQuestDates(quest);

  var normalizedCompletedDate = normalizeDateString(completedDate);
  var completedRecordId = quest.id;
  var completedDueDate = quest.dueDate;

  if (quest.scheduleType === "repeat") {
    completedRecordId = "repeat-completed-" + quest.id + "-" + normalizedCompletedDate;
  }

  if (quest.scheduleType === "range") {
    completedDueDate = quest.endDate;
  }

  var completedRecord = {
    id: completedRecordId,
    title: quest.title,
    difficulty: quest.difficulty,
    category: quest.category,
    scheduleType: quest.scheduleType,
    exp: quest.exp,
    damage: quest.damage,
    dueDate: completedDueDate,
    createdAt: quest.createdAt,
    completedTime: getCurrentTime(),
    completedAt: normalizedCompletedDate
  };

  if (quest.scheduleType === "range") {
    completedRecord.startDate = quest.startDate;
    completedRecord.endDate = quest.endDate;
  } else if (quest.scheduleType === "repeat") {
    completedRecord.originalQuestId = quest.id;
    completedRecord.startDate = quest.startDate;
    completedRecord.repeatType = quest.repeatType;
    completedRecord.occurrenceDate = normalizedCompletedDate;
    completedRecord.dueDate = normalizedCompletedDate;
  }

  return ensureCompletedQuestDates(completedRecord);
}

function resolveQuestBattle(quest) {
  var today = getTodayString();

  ensureQuestDates(quest);

  if (quest.scheduleType === "repeat") {
    if (addUniqueDateValue(quest.completedDates, today) === false) {
      battleMessage.textContent = translate("repeatAlreadyCompleted");
      return false;
    }
  } else {
    removeQuestById(quest.id);
  }

  completedQuestList.unshift(createCompletedQuestRecord(quest, today));
  player.exp = player.exp + quest.exp;
  completedCount = completedCount + 1;

  monster.hp = monster.hp - quest.damage;
  totalDamage = totalDamage + quest.damage;

  if (monster.hp < 0) {
    monster.hp = 0;
  }

  if (monster.hp === 0) {
    defeatedMonsterCount = defeatedMonsterCount + 1;
  }

  addTimeline(translate("timelineQuestComplete", {
    title: quest.title,
    exp: quest.exp
  }), "quest");
  addTimeline(translate("timelineDamage", {
    damage: quest.damage
  }), "damage");

  refreshQuestData({
    save: false
  });
  renderQuestList();
  renderCompletedQuestList();
  renderMissedQuestList();
  checkLevelUp();
  updateStatus();
  saveData();

  if (monster.hp === 0) {
    battleMessage.textContent = translate("battleMonsterDefeat");
    addTimeline(translate("timelineMonsterDefeat"), "victory");
    return true;
  }

  battleMessage.textContent = translate("battleQuestDone", {
    damage: quest.damage
  });
  return false;
}

function finishNormalBattle() {
  clearBattleEffects();
  monsterImage.src = monsterIdleImage;
  monsterImage.alt = translate("monsterIdleAlt");
  isBattleRunning = false;
  renderQuestList();
  battleMessage.textContent = translate("battleIdle");
}

function finishMonsterDefeat(waitTime) {
  setTimeout(function () {
    clearBattleEffects();
    monsterImage.classList.remove("monster-dead");
    currentMonsterIndex = currentMonsterIndex + 1;

    if (currentMonsterIndex >= monsterNames.length) {
      currentMonsterIndex = 0;
    }

    loadMonster();
    updateStatus();
    addTimeline(translate("timelineNewMonster"), "system");
    saveData();
    battleMessage.textContent = translate("battleNewMonster");
    isBattleRunning = false;
    renderQuestList();
  }, waitTime);
}

function clearBattleEffects() {
  warriorImage.src = warriorRunImage;
  warriorImage.alt = translate("samuraiIdleAlt");
  battleStage.classList.remove("battle-active");
  battleStage.classList.remove("dummy-hit");
  battleStage.classList.remove("hard-shake");
  attackEffect.classList.remove("show-effect");
  attackWord.classList.remove("show-word");
  damageMark.classList.remove("show-damage");
  monsterImage.classList.remove("monster-hit");
}

function deleteQuest(questId) {
  if (isBattleRunning === true) {
    alert(translate("deleteDuringBattle"));
    return;
  }

  if (confirm(translate("deleteConfirm")) === false) {
    return;
  }

  removeQuestById(questId);
  refreshQuestData({
    save: false
  });
  renderQuestList();
  renderCompletedQuestList();
  renderMissedQuestList();
  updateStatus();
  saveData();
}

function findQuestById(questId) {
  for (var i = 0; i < questList.length; i++) {
    if (questList[i].id === questId) {
      return questList[i];
    }
  }

  return null;
}

function removeQuestById(questId) {
  for (var i = 0; i < questList.length; i++) {
    if (questList[i].id === questId) {
      questList.splice(i, 1);
      return;
    }
  }
}

// ================================
// EXP / 레벨 처리
// ================================
function checkLevelUp() {
  var needExp = getNeedExp();

  while (player.exp >= needExp) {
    player.exp = player.exp - needExp;
    player.level = player.level + 1;
    needExp = getNeedExp();
    addTimeline(translate("timelineLevelUp", {
      level: player.level
    }), "level");
    alert(translate("timelineLevelUp", {
      level: player.level
    }));
  }
}

// 현재 시간 문자열
function getCurrentTime() {
  var now = new Date();
  var hour = now.getHours();
  var minute = now.getMinutes();

  if (hour < 10) {
    hour = "0" + hour;
  }

  if (minute < 10) {
    minute = "0" + minute;
  }

  return hour + ":" + minute;
}

function addTimeline(text, type) {
  var log = {
    time: getCurrentTime(),
    text: text,
    type: type
  };

  timelineList.unshift(log);

  if (timelineList.length > 30) {
    timelineList.pop();
  }

  renderTimeline();
  saveData();
}

function renderTimeline() {
  timelineListElement.innerHTML = "";

  if (timelineList.length === 0) {
    emptyTimelineMessage.style.display = "block";
    return;
  }

  emptyTimelineMessage.style.display = "none";

  for (var i = 0; i < timelineList.length; i++) {
    var logItem = document.createElement("li");
    logItem.className = "timeline-item log-" + timelineList[i].type;

    var time = document.createElement("span");
    time.className = "timeline-time";
    time.textContent = "[" + timelineList[i].time + "]";

    var text = document.createElement("p");
    text.textContent = timelineList[i].text;

    logItem.appendChild(time);
    logItem.appendChild(text);
    timelineListElement.appendChild(logItem);
  }
}

function updateMonsterHpView() {
  var monsterPercent = Math.floor((monster.hp / monster.maxHp) * 100);

  monsterHpText.textContent = monster.hp + " / " + monster.maxHp;
  monsterHpFill.style.width = monsterPercent + "%";
}

function renderPlayerExpBar() {
  if (
    playerLevelValue === null ||
    playerExpText === null ||
    playerExpBar === null ||
    playerExpFill === null
  ) {
    return;
  }

  renderPlayerProfile();
  var needExp = getNeedExp();
  var expPercent = Math.floor((player.exp / needExp) * 100);

  if (expPercent < 0) {
    expPercent = 0;
  }

  if (expPercent > 100) {
    expPercent = 100;
  }

  playerLevelValue.textContent = translate("levelValue", {
    level: player.level
  });
  playerExpText.textContent = translate("expValue", {
    current: player.exp,
    required: needExp
  });
  playerExpFill.style.width = expPercent + "%";
  playerExpBar.setAttribute("aria-valuemax", String(needExp));
  playerExpBar.setAttribute("aria-valuenow", String(Math.min(player.exp, needExp)));
}

// ================================
// 통계 / Chart.js 처리
// ================================
function changeStatsView(event) {
  var selectedView = event.currentTarget.getAttribute("data-stats-view");

  if (selectedView !== "overall" && selectedView !== "period") {
    return;
  }

  statsViewMode = selectedView;
  renderStats();
}

function changeStatsPeriod(event) {
  var selectedPeriod = event.currentTarget.getAttribute("data-stats-period");

  if (selectedPeriod !== "today" && selectedPeriod !== "week" && selectedPeriod !== "month") {
    return;
  }

  statsPeriod = selectedPeriod;
  renderStats();
}

function updateStatsViewControls() {
  for (var i = 0; i < statsViewButtons.length; i++) {
    var isActiveView = statsViewButtons[i].getAttribute("data-stats-view") === statsViewMode;

    if (isActiveView === true) {
      statsViewButtons[i].classList.add("active");
      statsViewButtons[i].setAttribute("aria-pressed", "true");
    } else {
      statsViewButtons[i].classList.remove("active");
      statsViewButtons[i].setAttribute("aria-pressed", "false");
    }
  }

  for (var j = 0; j < statsPeriodButtons.length; j++) {
    var isActivePeriod = statsPeriodButtons[j].getAttribute("data-stats-period") === statsPeriod;

    if (isActivePeriod === true) {
      statsPeriodButtons[j].classList.add("active");
      statsPeriodButtons[j].setAttribute("aria-pressed", "true");
    } else {
      statsPeriodButtons[j].classList.remove("active");
      statsPeriodButtons[j].setAttribute("aria-pressed", "false");
    }
  }

  if (statsViewMode === "period") {
    overallStatsCards.classList.add("is-hidden");
    periodControls.classList.add("active");
    periodStatsCards.classList.add("active");
  } else {
    overallStatsCards.classList.remove("is-hidden");
    periodControls.classList.remove("active");
    periodStatsCards.classList.remove("active");
  }
}

function getStatsPeriodRange() {
  var now = new Date();
  var start = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  var dayCount = 1;

  if (statsPeriod === "week") {
    dayCount = 7;
  } else if (statsPeriod === "month") {
    dayCount = 30;
  }

  start.setDate(start.getDate() - (dayCount - 1));

  return {
    start: start,
    end: now,
    dayCount: dayCount
  };
}

function getPeriodCompletedQuests() {
  var range = getStatsPeriodRange();
  var filteredQuests = [];

  for (var i = 0; i < completedQuestList.length; i++) {
    var completedDate = parseDateString(completedQuestList[i].completedAt);

    if (
      completedDate !== null &&
      completedDate >= range.start &&
      completedDate <= range.end
    ) {
      filteredQuests.push(completedQuestList[i]);
    }
  }

  return filteredQuests;
}

function getLocalDateKey(date) {
  var month = date.getMonth() + 1;
  var day = date.getDate();

  if (month < 10) {
    month = "0" + month;
  }

  if (day < 10) {
    day = "0" + day;
  }

  return date.getFullYear() + "-" + month + "-" + day;
}

function getDailyCompletionData(periodQuests) {
  var range = getStatsPeriodRange();
  var labels = [];
  var counts = [];
  var countByDate = {};
  var i;

  for (i = 0; i < periodQuests.length; i++) {
    var questDate = parseDateString(periodQuests[i].completedAt);

    if (questDate !== null) {
      var questDateKey = getLocalDateKey(questDate);

      if (typeof countByDate[questDateKey] !== "number") {
        countByDate[questDateKey] = 0;
      }

      countByDate[questDateKey] = countByDate[questDateKey] + 1;
    }
  }

  for (i = 0; i < range.dayCount; i++) {
    var currentDate = new Date(range.start);
    currentDate.setDate(range.start.getDate() + i);
    var currentDateKey = getLocalDateKey(currentDate);
    var dayCount = 0;

    if (typeof countByDate[currentDateKey] === "number") {
      dayCount = countByDate[currentDateKey];
    }

    labels.push((currentDate.getMonth() + 1) + "/" + currentDate.getDate());
    counts.push(dayCount);
  }

  return {
    labels: labels,
    counts: counts
  };
}

function renderStats() {
  refreshQuestData({
    save: true
  });
  var activeQuestCount = getTodayActiveQuests().length;
  var needExp = getNeedExp();
  var expPercent = Math.floor((player.exp / needExp) * 100);
  var expRemaining = needExp - player.exp;
  var periodQuests = getPeriodCompletedQuests();
  var todaySummary = getTodayQuestSummary();
  var periodExp = 0;
  var periodDamage = 0;

  if (expPercent < 0) {
    expPercent = 0;
  }

  if (expPercent > 100) {
    expPercent = 100;
  }

  if (expRemaining < 0) {
    expRemaining = 0;
  }

  for (var i = 0; i < periodQuests.length; i++) {
    var periodDifficulty = difficultyInfo[periodQuests[i].difficulty];

    if (periodDifficulty) {
      periodExp = periodExp + periodDifficulty.exp;
      periodDamage = periodDamage + periodDifficulty.damage;
    }
  }

  updateStatsViewControls();
  renderPlayerExpBar();
  statsLevelValue.textContent = translate("levelValue", { level: player.level });
  statsExpText.textContent = translate("expValue", { current: player.exp, required: needExp });
  statsExpRemaining.textContent = translate("expRemaining", { count: expRemaining });
  statsExpFill.style.width = expPercent + "%";
  statsExpBar.setAttribute("aria-valuemax", String(needExp));
  statsExpBar.setAttribute("aria-valuenow", String(Math.min(player.exp, needExp)));
  statsCompletedValue.textContent = completedCount;
  statsRemainingValue.textContent = activeQuestCount;
  statsStreakValue.textContent = streakDays;
  statsMissedValue.textContent = missedQuestList.length;
  statsTodayPlanValue.textContent = todaySummary.plannedCount;
  statsTodayCompletedValue.textContent = todaySummary.completedCount;
  statsTodayStatusValue.textContent = getTodayQuestStatusText();
  statsDefeatedValue.textContent = defeatedMonsterCount;
  statsDamageValue.textContent = totalDamage;
  statsMonsterHpValue.textContent = monster.hp + " / " + monster.maxHp;
  periodCompletedValue.textContent = periodQuests.length;
  periodExpValue.textContent = periodExp;
  periodDamageValue.textContent = periodDamage;
  renderCharts();
}

function getBarChartOptions(textColor, gridColor) {
  var animationOption = false;

  if (gameSettings.animation === true) {
    animationOption = { duration: 450 };
  }

  return {
    responsive: true,
    maintainAspectRatio: false,
    animation: animationOption,
    plugins: {
      legend: {
        display: false
      }
    },
    scales: {
      x: {
        ticks: {
          color: textColor
        },
        grid: {
          display: false
        }
      },
      y: {
        beginAtZero: true,
        ticks: {
          color: textColor,
          precision: 0,
          stepSize: 1
        },
        grid: {
          color: gridColor
        }
      }
    }
  };
}

function renderCharts() {
  if (questProgressChartInstance !== null) {
    questProgressChartInstance.destroy();
    questProgressChartInstance = null;
  }

  if (difficultyChartInstance !== null) {
    difficultyChartInstance.destroy();
    difficultyChartInstance = null;
  }

  if (categoryChartInstance !== null) {
    categoryChartInstance.destroy();
    categoryChartInstance = null;
  }

  var completedQuestsForCharts = completedQuestList;
  var activeQuestCount = getTodayActiveQuests().length;
  var chartSectionKey = "chartsTitle";
  var questProgressTitleKey = "questProgressChart";

  if (statsViewMode === "period") {
    completedQuestsForCharts = getPeriodCompletedQuests();
    chartSectionKey = "periodChartsTitle";
    questProgressTitleKey = "completionTrendChart";
  }

  if (chartSectionTitle !== null) {
    chartSectionTitle.textContent = translate(chartSectionKey);
  }

  if (questProgressChartTitle !== null) {
    questProgressChartTitle.textContent = translate(questProgressTitleKey);
  }

  if (
    typeof Chart !== "function" ||
    questProgressChartCanvas === null ||
    difficultyChartCanvas === null ||
    categoryChartCanvas === null
  ) {
    return;
  }

  var difficultyCounts = {
    easy: 0,
    normal: 0,
    hard: 0
  };
  var categoryCounts = {
    study: 0,
    health: 0,
    life: 0,
    hobby: 0
  };

  for (var i = 0; i < completedQuestsForCharts.length; i++) {
    var completedQuest = completedQuestsForCharts[i];

    if (Object.prototype.hasOwnProperty.call(difficultyCounts, completedQuest.difficulty)) {
      difficultyCounts[completedQuest.difficulty] = difficultyCounts[completedQuest.difficulty] + 1;
    }

    if (Object.prototype.hasOwnProperty.call(categoryCounts, completedQuest.category)) {
      categoryCounts[completedQuest.category] = categoryCounts[completedQuest.category] + 1;
    }
  }

  var isDarkMode = document.body.classList.contains("dark-mode");
  var textColor = "#536b78";
  var gridColor = "rgba(91, 130, 143, 0.14)";
  var cardColor = "#ffffff";

  if (isDarkMode === true) {
    textColor = "#c7d6d3";
    gridColor = "rgba(205, 225, 222, 0.12)";
    cardColor = "#203536";
  }

  try {
    if (statsViewMode === "period") {
      var dailyCompletionData = getDailyCompletionData(completedQuestsForCharts);
      var pointRadius = 4;

      if (statsPeriod === "month") {
        pointRadius = 2;
      }

      questProgressChartInstance = new Chart(questProgressChartCanvas, {
        type: "line",
        data: {
          labels: dailyCompletionData.labels,
          datasets: [{
            label: translate("chartDailyCompletedDataset"),
            data: dailyCompletionData.counts,
            borderColor: "#45b873",
            backgroundColor: "rgba(85, 201, 120, 0.18)",
            borderWidth: 3,
            pointBackgroundColor: "#ffffff",
            pointBorderColor: "#45b873",
            pointBorderWidth: 2,
            pointRadius: pointRadius,
            pointHoverRadius: 5,
            tension: 0.3,
            fill: true
          }]
        },
        options: getBarChartOptions(textColor, gridColor)
      });
    } else {
      var doughnutAnimationOption = false;

      if (gameSettings.animation === true) {
        doughnutAnimationOption = { duration: 450 };
      }

      questProgressChartInstance = new Chart(questProgressChartCanvas, {
        type: "doughnut",
        data: {
          labels: [
            translate("chartCompleted"),
            translate("chartRemaining"),
            translate("chartMissed")
          ],
          datasets: [{
            data: [completedQuestList.length, activeQuestCount, missedQuestList.length],
            backgroundColor: ["#55c978", "#5baef4", "#ff8275"],
            borderColor: cardColor,
            borderWidth: 3,
            hoverOffset: 5
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          cutout: "62%",
          animation: doughnutAnimationOption,
          plugins: {
            legend: {
              position: "bottom",
              labels: {
                color: textColor,
                boxWidth: 13,
                padding: 16
              }
            }
          }
        }
      });
    }

    difficultyChartInstance = new Chart(difficultyChartCanvas, {
      type: "bar",
      data: {
        labels: [
          getDifficultyLabel("easy"),
          getDifficultyLabel("normal"),
          getDifficultyLabel("hard")
        ],
        datasets: [{
          label: translate("chartDifficultyDataset"),
          data: [difficultyCounts.easy, difficultyCounts.normal, difficultyCounts.hard],
          backgroundColor: ["#55c978", "#5baef4", "#ff8275"],
          borderRadius: 7,
          barPercentage: 0.62
        }]
      },
      options: getBarChartOptions(textColor, gridColor)
    });

    categoryChartInstance = new Chart(categoryChartCanvas, {
      type: "bar",
      data: {
        labels: [
          translate("categoryStudy"),
          translate("categoryHealth"),
          translate("categoryLife"),
          translate("categoryHobby")
        ],
        datasets: [{
          label: translate("chartCategoryDataset"),
          data: [categoryCounts.study, categoryCounts.health, categoryCounts.life, categoryCounts.hobby],
          backgroundColor: ["#5baef4", "#55c978", "#ffb459", "#91a7ae"],
          borderRadius: 7,
          barPercentage: 0.58
        }]
      },
      options: getBarChartOptions(textColor, gridColor)
    });
  } catch (error) {
    console.warn("통계 그래프를 표시하지 못했습니다.", error);
  }
}

function updateStatus() {
  var activeQuestCount = getTodayActiveQuests().length;

  streakDaysValue.textContent = streakDays;
  completedCountValue.textContent = completedCount;
  remainingQuestValue.textContent = activeQuestCount;
  updateMonsterHpView();
  renderStats();
}

function resetGameData() {
  if (isBattleRunning === true) {
    alert(translate("resetDuringBattle"));
    return;
  }

  if (confirm(translate("resetConfirm")) === false) {
    return;
  }

  questList = [];
  completedQuestList = [];
  missedQuestList = [];
  dailyRecords = {};
  timelineList = [];
  player.level = 1;
  player.exp = 0;
  player.name = getDefaultPlayerName("ko");
  streakDays = 0;
  lastSuccessDate = null;
  completedCount = 0;
  defeatedMonsterCount = 0;
  totalDamage = 0;
  currentMonsterIndex = 0;
  currentLanguage = "ko";
  gameSettings.animation = true;
  gameSettings.darkMode = false;

  clearBattleEffects();
  closeQuestForm();
  showQuestView("activeQuestView");
  applyGameSettings();
  loadMonster();
  renderQuestList();
  renderCompletedQuestList();
  renderMissedQuestList();
  renderTimeline();
  updateStatus();
  applyLanguage();
  saveData();

  try {
    localStorage.removeItem(storageKey);
  } catch (error) {
    console.warn("저장된 모험 데이터를 삭제하지 못했습니다.", error);
  }

  battleMessage.textContent = translate("resetMessage");
  alert(translate("resetComplete"));
}
