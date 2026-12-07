(function (global) {
  'use strict';

  const TRANSLATIONS = {
    en: {
      appName: 'FitPulse',
      appSubtitle: 'Workout & Diet Planner',
      today: 'Today',
      yesterday: 'Yesterday',
      tomorrow: 'Tomorrow',
      navWorkouts: 'Workouts',
      navDiet: 'Diet',
      navProgress: 'Progress',

      // Header & Controls
      languageLabel: 'Language',
      themeToggleLight: 'Light mode',
      themeToggleDark: 'Dark mode',
      shareBtn: 'Share',
      settingsBtn: 'Goals',

      // Summary Strip
      workoutProgress: 'Workout',
      caloriesLabel: 'Calories',
      waterLabel: 'Water',
      streakLabel: 'Streak',
      daysUnit: 'days',
      dayUnit: 'day',
      kcalUnit: 'kcal',
      litersUnit: 'L',
      glassesUnit: 'glasses',
      glassUnit: 'glass',
      minUnit: 'min',
      setsUnit: 'sets',
      repsUnit: 'reps',

      // Days
      days: {
        mon: { full: 'Monday', short: 'Mon' },
        tue: { full: 'Tuesday', short: 'Tue' },
        wed: { full: 'Wednesday', short: 'Wed' },
        thu: { full: 'Thursday', short: 'Thu' },
        fri: { full: 'Friday', short: 'Fri' },
        sat: { full: 'Saturday', short: 'Sat' },
        sun: { full: 'Sunday', short: 'Sun' }
      },

      // Workout Types
      workoutTypes: {
        strength: 'Strength',
        cardio: 'Cardio',
        mobility: 'Mobility',
        rest: 'Rest'
      },

      // Workout Tab
      weeklySchedule: 'Weekly Workout Plan',
      workoutTypeLabel: 'Focus',
      markDayDone: 'Mark Day Complete',
      dayCompletedBadge: 'Day Completed',
      addExercise: 'Add Exercise',
      editExercise: 'Edit Exercise',
      exerciseName: 'Exercise Name',
      exerciseNamePlaceholder: 'e.g. Push-ups, 5km Run, Squats',
      setsLabel: 'Sets',
      repsLabel: 'Reps',
      durationLabel: 'Duration (min)',
      notesLabel: 'Notes (optional)',
      notesPlaceholder: 'e.g. Controlled tempo, 60s rest',
      exercisesCompletedOf: '{done} of {total} exercises done',
      restDayTitle: 'Active Recovery & Rest',
      restDayDesc: 'Give your muscles time to recover. Light walking or gentle stretching is great today, or add exercises if you feel energized.',
      emptyExercisesTitle: 'No exercises planned yet',
      emptyExercisesDesc: 'Tap "Add Exercise" to build your workout for this day.',
      saveExercise: 'Save Exercise',
      deleteExercise: 'Delete',
      editBtn: 'Edit',
      deleteBtn: 'Delete',
      cancelBtn: 'Cancel',
      saveBtn: 'Save',
      closeBtn: 'Close',

      // Diet Tab
      dailyDietTitle: 'Daily Diet & Hydration',
      prevDay: 'Previous day',
      nextDay: 'Next day',
      jumpToday: 'Go to Today',
      calorieTargetTitle: 'Daily Calorie Target',
      caloriesConsumed: '{used} / {target} kcal',
      caloriesRemaining: '{left} kcal remaining',
      caloriesOver: '{over} kcal over target',
      editTarget: 'Edit Target',
      waterTrackerTitle: 'Water Intake',
      waterProgressText: '{glasses} / {goal} glasses ({liters} L)',
      addWaterGlass: '+1 Glass (250ml)',
      removeWaterGlass: '-1',
      waterGoalReached: 'Hydration goal reached!',
      mealsTitle: 'Meals Log',
      addMeal: 'Add Meal',
      editMeal: 'Edit Meal',
      mealTypeLabel: 'Meal Type',
      mealTypes: {
        breakfast: 'Breakfast',
        lunch: 'Lunch',
        dinner: 'Dinner',
        snack: 'Snacks'
      },
      mealNameLabel: 'Meal / Food Name',
      mealNamePlaceholder: 'e.g. Grilled chicken & rice bowl',
      mealCaloriesLabel: 'Estimated Calories (kcal)',
      saveMeal: 'Save Meal',
      emptyMealsTitle: 'No meals logged for this day',
      emptyMealsDesc: 'Log your breakfast, lunch, dinner, or snacks to track daily calories.',
      emptyCategoryMeals: 'No entries yet',

      // Progress Tab
      progressTitle: 'Progress & Consistency',
      dailySnapshotTitle: 'Selected Day Snapshot',
      weeklyOverviewTitle: 'This Week Overview',
      workoutsDoneLabel: 'Workouts Done',
      avgCaloriesLabel: 'Avg Calories',
      waterGoalDaysLabel: 'Hydration Days',
      weeklyCompletionLabel: 'Weekly Completion',
      consistency30Title: '30-Day Consistency Tracker',
      consistency30Subtitle: 'Tracks workouts completed, calorie logs, and hydration over the last 30 days.',
      currentStreakTitle: 'Current Streak',
      bestStreakTitle: 'Best Streak',
      activeDays30Title: 'Active Days (30d)',
      legendNone: 'Rest / No log',
      legendPartial: 'Partial progress',
      legendFull: 'Daily goal hit',
      dayDetailPrompt: 'Tap any day square to inspect its summary.',
      dayDetailSummary: '{date}: Workout {workout} · {calories} kcal · {water} glasses water',
      statusDone: 'Completed',
      statusPending: 'Not done',
      resetDataTitle: 'Manage Data',
      resetToSample: 'Restore Starter Plan',
      clearAllData: 'Reset Everything',
      confirmResetSample: 'Restore the default starter weekly workout plan? Your meal logs will be kept.',
      confirmClearAll: 'Clear all workouts, meals, water logs, and settings? This cannot be undone.',

      // Goals Modal
      goalsModalTitle: 'Daily Targets',
      dailyCalorieTargetLabel: 'Daily Calorie Target (kcal)',
      dailyWaterGoalLabel: 'Daily Water Goal (glasses × 250ml)',
      saveGoals: 'Save Targets',

      // Share Modal
      shareTitle: 'Share Your Progress',
      shareSubtitle: 'Ready for TikTok, Instagram, and Facebook captions or stories.',
      shareLanguageLabel: 'Caption Language',
      copyCaptionBtn: 'Copy Text',
      nativeShareBtn: 'Share Now',
      copiedToast: 'Summary copied! Ready to paste on TikTok, Instagram, or Facebook.',
      savedToast: 'Saved',
      deletedToast: 'Removed',
      goalUpdatedToast: 'Daily targets updated',
      workoutCompletedToast: 'Workout day completed! Great job!',
      shareTemplateTitle: 'Daily Fitness & Nutrition Check-In',
      shareTemplateWorkout: 'Workout',
      shareTemplateCalories: 'Calories',
      shareTemplateWater: 'Water',
      shareTemplateStreak: 'Consistency Streak',
      shareTemplateWeek: 'Weekly Workouts',
      shareHashtags: '#FitnessJourney #WorkoutPlanner #HealthyHabits #DailyProgress',
      validationRequired: 'Please fill in all required fields.'
    },

    ckb: {
      appName: 'فیت‌پاڵس',
      appSubtitle: 'پلاندانەری وەرزش و خۆراک',
      today: 'ئەمڕۆ',
      yesterday: 'دوێنێ',
      tomorrow: 'سبەی',
      navWorkouts: 'وەرزش',
      navDiet: 'خۆراک',
      navProgress: 'پێشکەوتن',

      // Header & Controls
      languageLabel: 'زمان',
      themeToggleLight: 'دۆخی ڕووناک',
      themeToggleDark: 'دۆخی تاریک',
      shareBtn: 'هاوبەشکردن',
      settingsBtn: 'ئامانجەکان',

      // Summary Strip
      workoutProgress: 'وەرزش',
      caloriesLabel: 'کالۆری',
      waterLabel: 'ئاو',
      streakLabel: 'بەردەوامی',
      daysUnit: 'ڕۆژ',
      dayUnit: 'ڕۆژ',
      kcalUnit: 'کالۆری',
      litersUnit: 'لیتر',
      glassesUnit: 'پەرداخ',
      glassUnit: 'پەرداخ',
      minUnit: 'خولەک',
      setsUnit: 'سێت',
      repsUnit: 'جار',

      // Days
      days: {
        mon: { full: 'دووشەممە', short: 'دوو' },
        tue: { full: 'سێشەممە', short: 'سێ' },
        wed: { full: 'چوارشەممە', short: 'چوار' },
        thu: { full: 'پێنجشەممە', short: 'پێنج' },
        fri: { full: 'هەینی', short: 'هەینی' },
        sat: { full: 'شەممە', short: 'شەممە' },
        sun: { full: 'یەکشەممە', short: 'یەک' }
      },

      // Workout Types
      workoutTypes: {
        strength: 'هێز',
        cardio: 'کاردیۆ',
        mobility: 'نەرمی و کشان',
        rest: 'پشوودان'
      },

      // Workout Tab
      weeklySchedule: 'پلانی وەرزشی هەفتانە',
      workoutTypeLabel: 'جۆری ڕاهێنان',
      markDayDone: 'تەواوکردنی ڕۆژەکە',
      dayCompletedBadge: 'ڕۆژەکە تەواوبوو',
      addExercise: 'زیادکردنی ڕاهێنان',
      editExercise: 'دەستکاریکردنی ڕاهێنان',
      exerciseName: 'ناوی ڕاهێنان',
      exerciseNamePlaceholder: 'نموونە: شناو، ڕاکردنی ٥ کم، سکوات',
      setsLabel: 'سێت',
      repsLabel: 'جار (دووبارە)',
      durationLabel: 'ماوە (خولەک)',
      notesLabel: 'تێبینی (دڵخواز)',
      notesPlaceholder: 'نموونە: ٦٠ چرکە پشوو لە نێوان سێتەکان',
      exercisesCompletedOf: '{done} لە {total} ڕاهێنان تەواوکراوە',
      restDayTitle: 'پشوودان و چاکبوونەوە',
      restDayDesc: 'کات بدە بە ماسولکەکانت بۆ پشوودان. پیاسەیەکی سووک یان کشانی جەستە بۆ ئەمڕۆ گونجاوە، یان دەتوانیت ڕاهێنان زیاد بکەیت.',
      emptyExercisesTitle: 'هێشتا هیچ ڕاهێنانێک دانەنراوە',
      emptyExercisesDesc: 'کلیک لە «زیادکردنی ڕاهێنان» بکە بۆ ڕێکخستنی وەرزشی ئەمڕۆ.',
      saveExercise: 'پاشەکەوتکردن',
      deleteExercise: 'سڕینەوە',
      editBtn: 'دەستکاری',
      deleteBtn: 'سڕینەوە',
      cancelBtn: 'پاشگەزبوونەوە',
      saveBtn: 'پاشەکەوت',
      closeBtn: 'داخستن',

      // Diet Tab
      dailyDietTitle: 'خۆراک و ئاوخواردنەوەی ڕۆژانە',
      prevDay: 'ڕۆژی پێشوو',
      nextDay: 'ڕۆژی دواتر',
      jumpToday: 'گەڕانەوە بۆ ئەمڕۆ',
      calorieTargetTitle: 'ئامانجی کالۆری ڕۆژانە',
      caloriesConsumed: '{used} / {target} کالۆری',
      caloriesRemaining: '{left} کالۆری ماوە',
      caloriesOver: '{over} کالۆری لە ئامانج زیاترە',
      editTarget: 'گۆڕینی ئامانج',
      waterTrackerTitle: 'خواردنەوەی ئاو',
      waterProgressText: '{glasses} / {goal} پەرداخ ({liters} لیتر)',
      addWaterGlass: '+١ پەرداخ (٢٥٠ مل)',
      removeWaterGlass: '-١',
      waterGoalReached: 'ئامانجی ئاوخواردنەوە تەواوبوو!',
      mealsTitle: 'تۆماری ژەمەکان',
      addMeal: 'زیادکردنی ژەم',
      editMeal: 'دەستکاریکردنی ژەم',
      mealTypeLabel: 'جۆری ژەم',
      mealTypes: {
        breakfast: 'نانی بەیانی',
        lunch: 'نانی نیوەڕۆ',
        dinner: 'نانی ئێوارە',
        snack: 'سووکەژەم'
      },
      mealNameLabel: 'ناوی خواردن یان ژەم',
      mealNamePlaceholder: 'نموونە: سنگی مریشکی برژاو لەگەڵ برنج',
      mealCaloriesLabel: 'کالۆری خەمڵێنراو',
      saveMeal: 'پاشەکەوتکردنی ژەم',
      emptyMealsTitle: 'هیچ ژەمێک بۆ ئەم ڕۆژە تۆمارنەکراوە',
      emptyMealsDesc: 'نانی بەیانی، نیوەڕۆ، ئێوارە یان سووکەژەم زیاد بکە بۆ چاودێری کالۆری.',
      emptyCategoryMeals: 'هیچ تۆمارێک نییە',

      // Progress Tab
      progressTitle: 'پێشکەوتن و بەردەوامی',
      dailySnapshotTitle: 'پوختەی ڕۆژی هەڵبژێردراو',
      weeklyOverviewTitle: 'پوختەی ئەم هەفتەیە',
      workoutsDoneLabel: 'وەرزشی تەواوکراو',
      avgCaloriesLabel: 'تێکڕای کالۆری',
      waterGoalDaysLabel: 'ڕۆژانی ئامانجی ئاو',
      weeklyCompletionLabel: 'تەواوکردنی هەفتانە',
      consistency30Title: 'چاودێری بەردەوامیی ٣٠ ڕۆژە',
      consistency30Subtitle: 'پێوانەی تەواوکردنی وەرزش، تۆماری خۆراک و ئاوخواردنەوە لە ماوەی ٣٠ ڕۆژی ڕابردوودا.',
      currentStreakTitle: 'زنجیرەی ئێستا',
      bestStreakTitle: 'باشترین زنجیرە',
      activeDays30Title: 'ڕۆژانی چالاک (٣٠ ڕۆژ)',
      legendNone: 'پشوو / بێ تۆمار',
      legendPartial: 'بەشێکی تەواوە',
      legendFull: 'ئامانجی ڕۆژ تەواوبوو',
      dayDetailPrompt: 'کلیک لە هەر چوارگۆشەیەک بکە بۆ بینینی وردەکاریی ڕۆژەکە.',
      dayDetailSummary: '{date}: وەرزش {workout} · {calories} کالۆری · {water} پەرداخ ئاو',
      statusDone: 'تەواوبوو',
      statusPending: 'تەواونەبوو',
      resetDataTitle: 'بەڕێوەبردنی زانیارییەکان',
      resetToSample: 'گەڕاندنەوەی پلانی سەرەتایی',
      clearAllData: 'سڕینەوەی هەموو زانیارییەکان',
      confirmResetSample: 'پلانی سەرەتایی وەرزشی هەفتانە بگەڕێنرێتەوە؟ تۆماری ژەمەکانت دەمێننەوە.',
      confirmClearAll: 'هەموو وەرزش و ژەم و تۆماری ئاو و ڕێکخستنەکان بسڕێنرێنەوە؟ ئەم کردارە ناگەڕێتەوە.',

      // Goals Modal
      goalsModalTitle: 'ئامانجەکانی ڕۆژانە',
      dailyCalorieTargetLabel: 'ئامانجی کالۆری ڕۆژانە',
      dailyWaterGoalLabel: 'ئامانجی ئاوی ڕۆژانە (پەرداخ × ٢٥٠ مل)',
      saveGoals: 'پاشەکەوتکردنی ئامانجەکان',

      // Share Modal
      shareTitle: 'هاوبەشکردنی پێشکەوتنەکانت',
      shareSubtitle: 'ئامادەیە بۆ بڵاوکردنەوە لە تیکتۆک، ئینستاگرام و فەیسبووک.',
      shareLanguageLabel: 'زمانی دەق',
      copyCaptionBtn: 'لەبەرگرتنەوەی دەق',
      nativeShareBtn: 'هاوبەشکردن',
      copiedToast: 'دەقەکە لەبەرگیرایەوە! ئێستا دەتوانیت لە تیکتۆک، ئینستاگرام یان فەیسبووک دایبنێیت.',
      savedToast: 'پاشەکەوتکرا',
      deletedToast: 'سڕایەوە',
      goalUpdatedToast: 'ئامانجەکانی ڕۆژانە نوێکرانەوە',
      workoutCompletedToast: 'وەرزشی ئەمڕۆ تەواوبوو! ئافەرین!',
      shareTemplateTitle: 'پوختەی وەرزش و خۆراکی ڕۆژانە',
      shareTemplateWorkout: 'وەرزش',
      shareTemplateCalories: 'کالۆری',
      shareTemplateWater: 'ئاو',
      shareTemplateStreak: 'زنجیرەی بەردەوامی',
      shareTemplateWeek: 'وەرزشی هەفتە',
      shareHashtags: '#وەرزش #تەندروستی #خۆراک #FitPulse #KurdishFitness',
      validationRequired: 'تکایە هەموو خانە پێویستەکان پڕبکەرەوە.'
    },

    ar: {
      appName: 'فيت بالس',
      appSubtitle: 'مخطط التمارين والنظام الغذائي',
      today: 'اليوم',
      yesterday: 'أمس',
      tomorrow: 'غداً',
      navWorkouts: 'التمارين',
      navDiet: 'النظام الغذائي',
      navProgress: 'التقدم',

      // Header & Controls
      languageLabel: 'اللغة',
      themeToggleLight: 'الوضع الفاتح',
      themeToggleDark: 'الوضع الداكن',
      shareBtn: 'مشاركة',
      settingsBtn: 'الأهداف',

      // Summary Strip
      workoutProgress: 'التمرين',
      caloriesLabel: 'السعرات',
      waterLabel: 'الماء',
      streakLabel: 'الاستمرارية',
      daysUnit: 'أيام',
      dayUnit: 'يوم',
      kcalUnit: 'سعرة',
      litersUnit: 'لتر',
      glassesUnit: 'أكواب',
      glassUnit: 'كوب',
      minUnit: 'دقيقة',
      setsUnit: 'مجموعات',
      repsUnit: 'تكرار',

      // Days
      days: {
        mon: { full: 'الإثنين', short: 'إثن' },
        tue: { full: 'الثلاثاء', short: 'ثلا' },
        wed: { full: 'الأربعاء', short: 'أرب' },
        thu: { full: 'الخميس', short: 'خمي' },
        fri: { full: 'الجمعة', short: 'جمع' },
        sat: { full: 'السبت', short: 'سبت' },
        sun: { full: 'الأحد', short: 'أحد' }
      },

      // Workout Types
      workoutTypes: {
        strength: 'تمارين القوة',
        cardio: 'كارديو',
        mobility: 'المرونة والحركة',
        rest: 'راحة'
      },

      // Workout Tab
      weeklySchedule: 'جدول التمارين الأسبوعي',
      workoutTypeLabel: 'التركيز',
      markDayDone: 'إتمام اليوم',
      dayCompletedBadge: 'تم إتمام اليوم',
      addExercise: 'إضافة تمرين',
      editExercise: 'تعديل التمرين',
      exerciseName: 'اسم التمرين',
      exerciseNamePlaceholder: 'مثال: ضغط، جري ٥ كم، سكوات',
      setsLabel: 'المجموعات',
      repsLabel: 'التكرارات',
      durationLabel: 'المدة (دقيقة)',
      notesLabel: 'ملاحظات (اختياري)',
      notesPlaceholder: 'مثال: إيقاع متحكم، راحة ٦٠ ثانية',
      exercisesCompletedOf: 'تم إنجاز {done} من {total} تمارين',
      restDayTitle: 'راحة واستشفاء نشط',
      restDayDesc: 'امنح عضلاتك وقتاً للتعافي. المشي الخفيف أو التمدد اللطيف مثالي اليوم، أو أضف تمارين إذا رغبت.',
      emptyExercisesTitle: 'لا توجد تمارين مضافة بعد',
      emptyExercisesDesc: 'اضغط على "إضافة تمرين" لبناء جدول هذا اليوم.',
      saveExercise: 'حفظ التمرين',
      deleteExercise: 'حذف',
      editBtn: 'تعديل',
      deleteBtn: 'حذف',
      cancelBtn: 'إلغاء',
      saveBtn: 'حفظ',
      closeBtn: 'إغلاق',

      // Diet Tab
      dailyDietTitle: 'الوجبات وشرب الماء اليومي',
      prevDay: 'اليوم السابق',
      nextDay: 'اليوم التالي',
      jumpToday: 'الانتقال لليوم',
      calorieTargetTitle: 'هدف السعرات اليومي',
      caloriesConsumed: '{used} / {target} سعرة',
      caloriesRemaining: 'متبقي {left} سعرة',
      caloriesOver: 'تجاوزت الهدف بـ {over} سعرة',
      editTarget: 'تعديل الهدف',
      waterTrackerTitle: 'شرب الماء',
      waterProgressText: '{glasses} / {goal} أكواب ({liters} لتر)',
      addWaterGlass: '+١ كوب (٢٥٠ مل)',
      removeWaterGlass: '-١',
      waterGoalReached: 'تم تحقيق هدف شرب الماء!',
      mealsTitle: 'سجل الوجبات',
      addMeal: 'إضافة وجبة',
      editMeal: 'تعديل الوجبة',
      mealTypeLabel: 'نوع الوجبة',
      mealTypes: {
        breakfast: 'الفطور',
        lunch: 'الغداء',
        dinner: 'العشاء',
        snack: 'وجبة خفيفة'
      },
      mealNameLabel: 'اسم الوجبة أو الطعام',
      mealNamePlaceholder: 'مثال: دجاج مشوي مع أرز',
      mealCaloriesLabel: 'السعرات التقديرية',
      saveMeal: 'حفظ الوجبة',
      emptyMealsTitle: 'لم يتم تسجيل وجبات لهذا اليوم',
      emptyMealsDesc: 'سجل وجبات الفطور أو الغداء أو العشاء أو الوجبات الخفيفة لمتابعة سعراتك.',
      emptyCategoryMeals: 'لا توجد إدخالات بعد',

      // Progress Tab
      progressTitle: 'التقدم والاستمرارية',
      dailySnapshotTitle: 'ملخص اليوم المحدد',
      weeklyOverviewTitle: 'ملخص هذا الأسبوع',
      workoutsDoneLabel: 'التمارين المكتملة',
      avgCaloriesLabel: 'متوسط السعرات',
      waterGoalDaysLabel: 'أيام هدف الماء',
      weeklyCompletionLabel: 'الإنجاز الأسبوعي',
      consistency30Title: 'متتبع الاستمرارية لـ ٣٠ يوماً',
      consistency30Subtitle: 'يتتبع إتمام التمارين وتسجيل الوجبات وشرب الماء خلال آخر ٣٠ يوماً.',
      currentStreakTitle: 'السلسلة الحالية',
      bestStreakTitle: 'أفضل سلسلة',
      activeDays30Title: 'الأيام النشطة (٣٠ يوم)',
      legendNone: 'راحة / بدون سجل',
      legendPartial: 'تقدم جزئي',
      legendFull: 'تحقق هدف اليوم',
      dayDetailPrompt: 'اضغط على أي مربع يوم لعرض ملخصه.',
      dayDetailSummary: '{date}: التمرين {workout} · {calories} سعرة · {water} أكواب ماء',
      statusDone: 'مكتمل',
      statusPending: 'غير مكتمل',
      resetDataTitle: 'إدارة البيانات',
      resetToSample: 'استعادة الخطة الافتراضية',
      clearAllData: 'إعادة ضبط الكل',
      confirmResetSample: 'هل تريد استعادة خطة التمارين الأسبوعية الافتراضية؟ سيتم الاحتفاظ بسجلات وجباتك.',
      confirmClearAll: 'هل تريد مسح جميع التمارين والوجبات وسجلات الماء والإعدادات؟ لا يمكن التراجع عن هذا.',

      // Goals Modal
      goalsModalTitle: 'الأهداف اليومية',
      dailyCalorieTargetLabel: 'هدف السعرات اليومي',
      dailyWaterGoalLabel: 'هدف الماء اليومي (أكواب × ٢٥٠ مل)',
      saveGoals: 'حفظ الأهداف',

      // Share Modal
      shareTitle: 'شارك تقدمك',
      shareSubtitle: 'جاهز للنشر على تيك توك وإنستغرام وفيسبوك.',
      shareLanguageLabel: 'لغة النص',
      copyCaptionBtn: 'نسخ النص',
      nativeShareBtn: 'مشاركة الآن',
      copiedToast: 'تم نسخ الملخص! جاهز للصق في تيك توك أو إنستغرام أو فيسبوك.',
      savedToast: 'تم الحفظ',
      deletedToast: 'تم الحذف',
      goalUpdatedToast: 'تم تحديث الأهداف اليومية',
      workoutCompletedToast: 'تم إتمام تمرين اليوم! عمل رائع!',
      shareTemplateTitle: 'تحديث اللياقة والتغذية اليومي',
      shareTemplateWorkout: 'التمرين',
      shareTemplateCalories: 'السعرات',
      shareTemplateWater: 'الماء',
      shareTemplateStreak: 'سلسلة الاستمرارية',
      shareTemplateWeek: 'تمارين الأسبوع',
      shareHashtags: '#لياقة #صحة #تغذية #تحدي_اللياقة #FitPulse',
      validationRequired: 'يرجى تعبئة جميع الحقول المطلوبة.'
    }
  };

  const STARTER_EXERCISES = {
    en: {
      mon: {
        type: 'strength',
        exercises: [
          { id: 'ex_mon_1', name: 'Push-Ups', sets: 3, reps: 15, duration: 10, notes: 'Chest & triceps' },
          { id: 'ex_mon_2', name: 'Goblet Squats', sets: 4, reps: 12, duration: 15, notes: 'Controlled descent' },
          { id: 'ex_mon_3', name: 'Plank Hold', sets: 3, reps: 1, duration: 5, notes: '45–60 sec per set' }
        ]
      },
      tue: {
        type: 'cardio',
        exercises: [
          { id: 'ex_tue_1', name: 'Brisk Run / Jog', sets: 1, reps: 1, duration: 25, notes: 'Steady conversational pace' },
          { id: 'ex_tue_2', name: 'Jump Rope Intervals', sets: 5, reps: 40, duration: 10, notes: '30s rest between sets' }
        ]
      },
      wed: {
        type: 'mobility',
        exercises: [
          { id: 'ex_wed_1', name: 'Dynamic Hip & Shoulder Flow', sets: 2, reps: 10, duration: 12, notes: 'Smooth breathing' },
          { id: 'ex_wed_2', name: 'Hamstring & Thoracic Stretch', sets: 2, reps: 8, duration: 10, notes: 'Hold 30s each side' }
        ]
      },
      thu: {
        type: 'strength',
        exercises: [
          { id: 'ex_thu_1', name: 'Dumbbell Rows', sets: 4, reps: 12, duration: 15, notes: 'Upper back focus' },
          { id: 'ex_thu_2', name: 'Walking Lunges', sets: 3, reps: 16, duration: 12, notes: '8 each leg' },
          { id: 'ex_thu_3', name: 'Shoulder Press', sets: 3, reps: 12, duration: 10, notes: 'Core braced' }
        ]
      },
      fri: {
        type: 'cardio',
        exercises: [
          { id: 'ex_fri_1', name: 'HIIT Cycling or Sprints', sets: 6, reps: 1, duration: 20, notes: '30s fast, 60s easy' },
          { id: 'ex_fri_2', name: 'Core Bicycle Crunches', sets: 3, reps: 20, duration: 8, notes: 'Controlled twist' }
        ]
      },
      sat: {
        type: 'strength',
        exercises: [
          { id: 'ex_sat_1', name: 'Full-Body Circuit', sets: 3, reps: 12, duration: 20, notes: 'Burpees, squats, rows' },
          { id: 'ex_sat_2', name: 'Glute Bridges', sets: 3, reps: 15, duration: 10, notes: 'Pause 2s at top' }
        ]
      },
      sun: {
        type: 'rest',
        exercises: []
      }
    },
    ckb: {
      mon: {
        type: 'strength',
        exercises: [
          { id: 'ex_mon_1', name: 'شناو (Push-Ups)', sets: 3, reps: 15, duration: 10, notes: 'سنگ و قۆڵ' },
          { id: 'ex_mon_2', name: 'سکوات (Squats)', sets: 4, reps: 12, duration: 15, notes: 'هێواش و ڕێک' },
          { id: 'ex_mon_3', name: 'پلانک (Plank)', sets: 3, reps: 1, duration: 5, notes: '٤٥ تا ٦٠ چرکە بۆ هەر سێتێک' }
        ]
      },
      tue: {
        type: 'cardio',
        exercises: [
          { id: 'ex_tue_1', name: 'ڕاکردنی مامناوەند', sets: 1, reps: 1, duration: 25, notes: 'خێراییەکی جێگیر' },
          { id: 'ex_tue_2', name: 'پەتپەتێن', sets: 5, reps: 40, duration: 10, notes: '٣٠ چرکە پشوو' }
        ]
      },
      wed: {
        type: 'mobility',
        exercises: [
          { id: 'ex_wed_1', name: 'کشانی شان و سمت', sets: 2, reps: 10, duration: 12, notes: 'هەناسەدانی قووڵ' },
          { id: 'ex_wed_2', name: 'کشانی پشت و قاچ', sets: 2, reps: 8, duration: 10, notes: '٣٠ چرکە بۆ هەر لایەک' }
        ]
      },
      thu: {
        type: 'strength',
        exercises: [
          { id: 'ex_thu_1', name: 'ڕاکێشانی دمبڵ بۆ پشت', sets: 4, reps: 12, duration: 15, notes: 'پشتی سەرەوە' },
          { id: 'ex_thu_2', name: 'هەنگاوی لەنج (Lunges)', sets: 3, reps: 16, duration: 12, notes: '٨ بۆ هەر قاچێک' },
          { id: 'ex_thu_3', name: 'پەستانی شان', sets: 3, reps: 12, duration: 10, notes: 'سک توند بکە' }
        ]
      },
      fri: {
        type: 'cardio',
        exercises: [
          { id: 'ex_fri_1', name: 'پاسکیلسواری خێرا (HIIT)', sets: 6, reps: 1, duration: 20, notes: '٣٠ چرکە خێرا، ٦٠ چرکە هێواش' },
          { id: 'ex_fri_2', name: 'ڕاهێنانی سک', sets: 3, reps: 20, duration: 8, notes: 'بە هێواشی' }
        ]
      },
      sat: {
        type: 'strength',
        exercises: [
          { id: 'ex_sat_1', name: 'ڕاهێنانی گشتی جەستە', sets: 3, reps: 12, duration: 20, notes: 'بێرپی و سکوات' },
          { id: 'ex_sat_2', name: 'بەرزکردنەوەی سمت', sets: 3, reps: 15, duration: 10, notes: '٢ چرکە وەستان لە سەرەوە' }
        ]
      },
      sun: {
        type: 'rest',
        exercises: []
      }
    },
    ar: {
      mon: {
        type: 'strength',
        exercises: [
          { id: 'ex_mon_1', name: 'تمرين الضغط', sets: 3, reps: 15, duration: 10, notes: 'الصدر والذراعين' },
          { id: 'ex_mon_2', name: 'سكوات', sets: 4, reps: 12, duration: 15, notes: 'نزول متحكم به' },
          { id: 'ex_mon_3', name: 'بلانك', sets: 3, reps: 1, duration: 5, notes: '٤٥ إلى ٦٠ ثانية لكل مجموعة' }
        ]
      },
      tue: {
        type: 'cardio',
        exercises: [
          { id: 'ex_tue_1', name: 'جري متوسط الشدة', sets: 1, reps: 1, duration: 25, notes: 'وتيرة ثابتة' },
          { id: 'ex_tue_2', name: 'نط الحبل المتقطع', sets: 5, reps: 40, duration: 10, notes: 'راحة ٣٠ ثانية' }
        ]
      },
      wed: {
        type: 'mobility',
        exercises: [
          { id: 'ex_wed_1', name: 'مرونة الورك والكتفين', sets: 2, reps: 10, duration: 12, notes: 'تنفس هادئ' },
          { id: 'ex_wed_2', name: 'تمدد الأرجل والظهر', sets: 2, reps: 8, duration: 10, notes: 'ثبات ٣٠ ثانية لكل جانب' }
        ]
      },
      thu: {
        type: 'strength',
        exercises: [
          { id: 'ex_thu_1', name: 'سحب الدمبل للظهر', sets: 4, reps: 12, duration: 15, notes: 'تركيز على أعلى الظهر' },
          { id: 'ex_thu_2', name: 'تمارين الطعن (Lunges)', sets: 3, reps: 16, duration: 12, notes: '٨ لكل ساق' },
          { id: 'ex_thu_3', name: 'ضغط الكتفين', sets: 3, reps: 12, duration: 10, notes: 'شد عضلات البطن' }
        ]
      },
      fri: {
        type: 'cardio',
        exercises: [
          { id: 'ex_fri_1', name: 'دراجة هوائية عالية الشدة (HIIT)', sets: 6, reps: 1, duration: 20, notes: '٣٠ ثانية سريع، ٦٠ ثانية خفيف' },
          { id: 'ex_fri_2', name: 'تمارين البطن', sets: 3, reps: 20, duration: 8, notes: 'حركة منضبطة' }
        ]
      },
      sat: {
        type: 'strength',
        exercises: [
          { id: 'ex_sat_1', name: 'دائرة شاملة للجسم', sets: 3, reps: 12, duration: 20, notes: 'بيربي وسكوات' },
          { id: 'ex_sat_2', name: 'جسر الأرداف', sets: 3, reps: 15, duration: 10, notes: 'توقف ثانيتين بالأعلى' }
        ]
      },
      sun: {
        type: 'rest',
        exercises: []
      }
    }
  };

  function getTranslation(lang, keyPath, vars) {
    const dict = TRANSLATIONS[lang] || TRANSLATIONS.en;
    const parts = keyPath.split('.');
    let value = dict;
    for (let i = 0; i < parts.length; i += 1) {
      if (value && Object.prototype.hasOwnProperty.call(value, parts[i])) {
        value = value[parts[i]];
      } else {
        value = null;
        break;
      }
    }
    if (value == null) {
      let fallback = TRANSLATIONS.en;
      for (let i = 0; i < parts.length; i += 1) {
        fallback = fallback ? fallback[parts[i]] : null;
      }
      value = fallback != null ? fallback : keyPath;
    }
    if (typeof value === 'string' && vars) {
      return value.replace(/\{(\w+)\}/g, function (_, k) {
        return Object.prototype.hasOwnProperty.call(vars, k) ? String(vars[k]) : '{' + k + '}';
      });
    }
    return value;
  }

  function isRtlLanguage(lang) {
    return lang === 'ckb' || lang === 'ar';
  }

  global.AppI18n = {
    SUPPORTED_LANGS: ['ckb', 'ar', 'en'],
    TRANSLATIONS: TRANSLATIONS,
    STARTER_EXERCISES: STARTER_EXERCISES,
    t: getTranslation,
    isRtl: isRtlLanguage
  };
})(window);
