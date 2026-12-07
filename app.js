(function () {
  'use strict';

  const STORAGE_KEY = 'fitness_diet_planner_v1';
  const WEEKDAYS = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'];
  const WORKOUT_TYPES = ['strength', 'cardio', 'mobility', 'rest'];
  const MEAL_TYPES = ['breakfast', 'lunch', 'dinner', 'snack'];
  const GLASS_ML = 250;

  const I18n = window.AppI18n;

  // --- Date Utilities (local calendar safe) ---
  function toISODate(date) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return y + '-' + m + '-' + d;
  }

  function parseISODate(iso) {
    if (!iso || typeof iso !== 'string') return new Date();
    const parts = iso.split('-').map(Number);
    return new Date(parts[0], (parts[1] || 1) - 1, parts[2] || 1);
  }

  function addDays(iso, delta) {
    const dt = parseISODate(iso);
    dt.setDate(dt.getDate() + delta);
    return toISODate(dt);
  }

  function getWeekdayKey(date) {
    const jsDay = date.getDay(); // 0=Sun..6=Sat
    const map = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
    return map[jsDay];
  }

  function getCurrentWeekDates(referenceIso) {
    const ref = parseISODate(referenceIso || toISODate(new Date()));
    const jsDay = ref.getDay(); // 0=Sun, 1=Mon..6=Sat
    const diffToMon = jsDay === 0 ? -6 : 1 - jsDay;
    const monday = new Date(ref.getFullYear(), ref.getMonth(), ref.getDate() + diffToMon);
    const result = {};
    WEEKDAYS.forEach(function (key, idx) {
      const d = new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + idx);
      result[key] = toISODate(d);
    });
    return result;
  }

  function uid(prefix) {
    return prefix + '_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 7);
  }

  // --- Starter Plan Builder ---
  function buildStarterWorkoutPlan(lang) {
    const templates = I18n.STARTER_EXERCISES[lang] || I18n.STARTER_EXERCISES.en;
    const plan = {};
    WEEKDAYS.forEach(function (dayKey) {
      const src = templates[dayKey] || { type: 'rest', exercises: [] };
      plan[dayKey] = {
        type: src.type,
        exercises: src.exercises.map(function (ex) {
          return {
            id: ex.id,
            starterKey: ex.id,
            starterSynced: true,
            name: ex.name,
            sets: ex.sets,
            reps: ex.reps,
            duration: ex.duration,
            notes: ex.notes || ''
          };
        })
      };
    });
    return plan;
  }

  function syncStarterExercisesToLanguage(plan, lang) {
    const templates = I18n.STARTER_EXERCISES[lang] || I18n.STARTER_EXERCISES.en;
    const lookup = {};
    WEEKDAYS.forEach(function (dayKey) {
      const list = (templates[dayKey] && templates[dayKey].exercises) || [];
      list.forEach(function (ex) {
        lookup[ex.id] = ex;
      });
    });

    WEEKDAYS.forEach(function (dayKey) {
      if (!plan[dayKey] || !Array.isArray(plan[dayKey].exercises)) return;
      plan[dayKey].exercises.forEach(function (ex) {
        if (ex.starterSynced && ex.starterKey && lookup[ex.starterKey]) {
          ex.name = lookup[ex.starterKey].name;
          ex.notes = lookup[ex.starterKey].notes || '';
        }
      });
    });
  }

  // --- Persistence ---
  function createDefaultState() {
    const defaultLang = 'en';
    return {
      version: 1,
      lang: defaultLang,
      theme: 'light',
      goals: {
        calories: 2200,
        waterGlasses: 8
      },
      workoutPlan: buildStarterWorkoutPlan(defaultLang),
      dailyLogs: {}
    };
  }

  function safeReadStorage() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      return JSON.parse(raw);
    } catch (err) {
      return null;
    }
  }

  function safeWriteStorage(data) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (err) {
      // Ignore storage quota or private mode failures
    }
  }

  function loadState() {
    const saved = safeReadStorage();
    const fallback = createDefaultState();
    if (!saved || typeof saved !== 'object') {
      safeWriteStorage(fallback);
      return fallback;
    }

    const lang = I18n.SUPPORTED_LANGS.indexOf(saved.lang) !== -1 ? saved.lang : fallback.lang;
    const theme = saved.theme === 'dark' ? 'dark' : 'light';
    const goals = {
      calories: Number(saved.goals && saved.goals.calories) >= 800 ? Number(saved.goals.calories) : 2200,
      waterGlasses: Number(saved.goals && saved.goals.waterGlasses) >= 1 ? Number(saved.goals.waterGlasses) : 8
    };

    const workoutPlan = {};
    WEEKDAYS.forEach(function (dayKey) {
      const day = saved.workoutPlan && saved.workoutPlan[dayKey];
      if (day && typeof day === 'object') {
        const type = WORKOUT_TYPES.indexOf(day.type) !== -1 ? day.type : 'rest';
        const exercises = Array.isArray(day.exercises)
          ? day.exercises.map(function (ex) {
              return {
                id: String(ex.id || uid('ex')),
                starterKey: ex.starterKey || null,
                starterSynced: Boolean(ex.starterSynced),
                name: String(ex.name || ''),
                sets: Math.max(1, Number(ex.sets) || 1),
                reps: Math.max(1, Number(ex.reps) || 1),
                duration: Math.max(1, Number(ex.duration) || 5),
                notes: String(ex.notes || '')
              };
            })
          : [];
        workoutPlan[dayKey] = { type: type, exercises: exercises };
      } else {
        workoutPlan[dayKey] = fallback.workoutPlan[dayKey];
      }
    });

    const dailyLogs = saved.dailyLogs && typeof saved.dailyLogs === 'object' ? saved.dailyLogs : {};

    return {
      version: 1,
      lang: lang,
      theme: theme,
      goals: goals,
      workoutPlan: workoutPlan,
      dailyLogs: dailyLogs
    };
  }

  let state = loadState();
  const todayIso = toISODate(new Date());
  let activeTab = 'workouts';
  let selectedWeekday = getWeekdayKey(new Date());
  let selectedDateIso = todayIso;
  let selectedHeatmapIso = todayIso;
  let confirmCallback = null;
  let toastTimer = null;

  function saveState() {
    safeWriteStorage(state);
  }

  function t(key, vars) {
    return I18n.t(state.lang, key, vars);
  }

  function ensureDayLog(dateIso) {
    if (!state.dailyLogs[dateIso] || typeof state.dailyLogs[dateIso] !== 'object') {
      state.dailyLogs[dateIso] = {
        completedExerciseIds: [],
        workoutDayCompleted: false,
        meals: [],
        waterGlasses: 0
      };
    }
    const log = state.dailyLogs[dateIso];
    if (!Array.isArray(log.completedExerciseIds)) log.completedExerciseIds = [];
    if (!Array.isArray(log.meals)) log.meals = [];
    if (typeof log.waterGlasses !== 'number' || log.waterGlasses < 0) log.waterGlasses = 0;
    log.workoutDayCompleted = Boolean(log.workoutDayCompleted);
    return log;
  }

  function getReadOnlyDayLog(dateIso) {
    const log = state.dailyLogs[dateIso];
    if (!log) {
      return { completedExerciseIds: [], workoutDayCompleted: false, meals: [], waterGlasses: 0 };
    }
    return {
      completedExerciseIds: Array.isArray(log.completedExerciseIds) ? log.completedExerciseIds : [],
      workoutDayCompleted: Boolean(log.workoutDayCompleted),
      meals: Array.isArray(log.meals) ? log.meals : [],
      waterGlasses: typeof log.waterGlasses === 'number' ? Math.max(0, log.waterGlasses) : 0
    };
  }

  // --- Calculations ---
  function getWorkoutStatsForDate(dateIso) {
    const weekdayKey = getWeekdayKey(parseISODate(dateIso));
    const planDay = state.workoutPlan[weekdayKey] || { type: 'rest', exercises: [] };
    const log = getReadOnlyDayLog(dateIso);
    const total = planDay.exercises.length;
    const validIds = new Set(planDay.exercises.map(function (e) { return e.id; }));
    const doneCount = log.completedExerciseIds.filter(function (id) { return validIds.has(id); }).length;

    let pct = 0;
    let isDayDone = log.workoutDayCompleted;
    if (total > 0) {
      pct = Math.round((doneCount / total) * 100);
      if (doneCount === total) {
        isDayDone = true;
      }
      if (isDayDone && pct < 100) {
        pct = 100;
      }
    } else {
      pct = isDayDone ? 100 : 0;
    }

    return {
      weekdayKey: weekdayKey,
      type: planDay.type,
      exercises: planDay.exercises,
      total: total,
      doneCount: doneCount,
      pct: pct,
      isDayDone: isDayDone
    };
  }

  function getTotalCaloriesForDate(dateIso) {
    const log = getReadOnlyDayLog(dateIso);
    return log.meals.reduce(function (sum, meal) {
      return sum + (Number(meal.calories) || 0);
    }, 0);
  }

  function getDayConsistencyLevel(dateIso) {
    const workout = getWorkoutStatsForDate(dateIso);
    const log = getReadOnlyDayLog(dateIso);
    const hasMeals = log.meals.length > 0;
    const waterMet = log.waterGlasses >= state.goals.waterGlasses;
    const hasWater = log.waterGlasses > 0;
    const hasPartialWorkout = workout.doneCount > 0;

    let pillars = 0;
    if (workout.isDayDone) pillars += 1;
    if (hasMeals) pillars += 1;
    if (waterMet) pillars += 1;

    if (pillars >= 2 || (workout.isDayDone && (hasMeals || hasWater))) {
      return 2;
    }
    if (pillars === 1 || hasPartialWorkout || hasWater || hasMeals) {
      return 1;
    }
    return 0;
  }

  function computeStreaks() {
    let currentStreak = 0;
    let cursor = todayIso;
    if (getDayConsistencyLevel(cursor) === 0) {
      cursor = addDays(todayIso, -1);
    }
    while (getDayConsistencyLevel(cursor) > 0 && currentStreak < 365) {
      currentStreak += 1;
      cursor = addDays(cursor, -1);
    }

    // Best streak over the last 90 days (plus any older logged dates)
    let bestStreak = 0;
    let running = 0;
    for (let i = 89; i >= 0; i -= 1) {
      const iso = addDays(todayIso, -i);
      if (getDayConsistencyLevel(iso) > 0) {
        running += 1;
        if (running > bestStreak) bestStreak = running;
      } else {
        running = 0;
      }
    }
    if (currentStreak > bestStreak) bestStreak = currentStreak;

    let activeDays30 = 0;
    for (let j = 0; j < 30; j += 1) {
      const dIso = addDays(todayIso, -j);
      if (getDayConsistencyLevel(dIso) > 0) activeDays30 += 1;
    }

    return {
      currentStreak: currentStreak,
      bestStreak: bestStreak,
      activeDays30: activeDays30
    };
  }

  // --- SVG Icon Builders ---
  function createSvgIcon(type) {
    const svgNS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '2.1');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');

    if (type === 'check') {
      const p = document.createElementNS(svgNS, 'polyline');
      p.setAttribute('points', '20 6 9 17 4 12');
      svg.appendChild(p);
    } else if (type === 'edit') {
      const p1 = document.createElementNS(svgNS, 'path');
      p1.setAttribute('d', 'M12 20h9');
      const p2 = document.createElementNS(svgNS, 'path');
      p2.setAttribute('d', 'M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z');
      svg.appendChild(p1);
      svg.appendChild(p2);
    } else if (type === 'trash') {
      const p1 = document.createElementNS(svgNS, 'polyline');
      p1.setAttribute('points', '3 6 5 6 21 6');
      const p2 = document.createElementNS(svgNS, 'path');
      p2.setAttribute('d', 'M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6');
      const p3 = document.createElementNS(svgNS, 'path');
      p3.setAttribute('d', 'M10 11v6M14 11v6M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2');
      svg.appendChild(p1);
      svg.appendChild(p2);
      svg.appendChild(p3);
    } else if (type === 'drop') {
      const p = document.createElementNS(svgNS, 'path');
      p.setAttribute('d', 'M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z');
      svg.appendChild(p);
    } else if (type === 'dumbbell') {
      const p = document.createElementNS(svgNS, 'path');
      p.setAttribute('d', 'M6.5 6.5h11M6.5 17.5h11M4 10v4M20 10v4M7 8v8M17 8v8M9.5 12h5');
      svg.appendChild(p);
    } else if (type === 'coffee') {
      const p1 = document.createElementNS(svgNS, 'path');
      p1.setAttribute('d', 'M17 8h1a4 4 0 1 1 0 8h-1');
      const p2 = document.createElementNS(svgNS, 'path');
      p2.setAttribute('d', 'M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z');
      svg.appendChild(p1);
      svg.appendChild(p2);
    } else if (type === 'sparkles') {
      const p = document.createElementNS(svgNS, 'path');
      p.setAttribute('d', 'M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9Z');
      svg.appendChild(p);
    }
    return svg;
  }

  // --- Toast & Modals ---
  function showToast(message) {
    const el = document.getElementById('toast');
    el.textContent = message;
    el.classList.remove('hidden');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      el.classList.add('hidden');
    }, 2600);
  }

  function openModal(id) {
    const el = document.getElementById(id);
    if (el) el.classList.remove('hidden');
  }

  function closeModal(id) {
    const el = document.getElementById(id);
    if (el) el.classList.add('hidden');
  }

  function askConfirm(message, okLabelKey, onConfirm) {
    document.getElementById('modal-confirm-msg').textContent = message;
    document.getElementById('btn-confirm-ok').textContent = t(okLabelKey || 'deleteBtn');
    confirmCallback = onConfirm;
    openModal('modal-confirm');
  }

  // --- Language & Theme Application ---
  function applyDirectionAndTheme() {
    const html = document.documentElement;
    html.setAttribute('lang', state.lang);
    html.setAttribute('dir', I18n.isRtl(state.lang) ? 'rtl' : 'ltr');
    html.setAttribute('data-theme', state.theme);

    document.querySelectorAll('.lang-chip').forEach(function (btn) {
      btn.classList.toggle('active', btn.getAttribute('data-lang') === state.lang);
    });
  }

  function applyStaticTranslations() {
    document.title = t('appName') + ' — ' + t('appSubtitle');
    document.getElementById('app-title').textContent = t('appName');
    document.getElementById('app-subtitle').textContent = t('appSubtitle');
    document.getElementById('btn-share-label').textContent = t('shareBtn');

    document.getElementById('btn-open-goals').setAttribute('aria-label', t('settingsBtn'));
    document.getElementById('btn-open-goals').setAttribute('title', t('settingsBtn'));
    const themeLabel = state.theme === 'dark' ? t('themeToggleLight') : t('themeToggleDark');
    document.getElementById('btn-theme-toggle').setAttribute('aria-label', themeLabel);
    document.getElementById('btn-theme-toggle').setAttribute('title', themeLabel);

    document.getElementById('btn-prev-date').setAttribute('aria-label', t('prevDay'));
    document.getElementById('btn-next-date').setAttribute('aria-label', t('nextDay'));

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      const key = el.getAttribute('data-i18n');
      el.textContent = t(key);
    });

    // Placeholders
    document.getElementById('ex-name').setAttribute('placeholder', t('exerciseNamePlaceholder'));
    document.getElementById('ex-notes').setAttribute('placeholder', t('notesPlaceholder'));
    document.getElementById('meal-name').setAttribute('placeholder', t('mealNamePlaceholder'));
  }

  // --- Render Summary Strip ---
  function renderSummaryStrip() {
    const todayWorkout = getWorkoutStatsForDate(todayIso);
    const todayCalories = getTotalCaloriesForDate(todayIso);
    const todayLog = getReadOnlyDayLog(todayIso);
    const streaks = computeStreaks();

    document.getElementById('strip-workout-pct').textContent = todayWorkout.pct + '%';
    document.getElementById('strip-workout-bar').style.width = todayWorkout.pct + '%';

    document.getElementById('strip-calories').textContent = String(todayCalories);
    const calPct = Math.min(100, Math.round((todayCalories / state.goals.calories) * 100));
    document.getElementById('strip-calories-bar').style.width = calPct + '%';

    document.getElementById('strip-water').textContent =
      todayLog.waterGlasses + '/' + state.goals.waterGlasses;
    const waterPct = Math.min(100, Math.round((todayLog.waterGlasses / state.goals.waterGlasses) * 100));
    document.getElementById('strip-water-bar').style.width = waterPct + '%';

    document.getElementById('strip-streak').textContent = String(streaks.currentStreak);
    document.getElementById('strip-streak-unit').textContent =
      streaks.currentStreak === 1 ? t('dayUnit') : t('daysUnit');
  }

  // --- Render Workouts Tab ---
  function renderWorkoutsTab() {
    const weekDates = getCurrentWeekDates();
    const todayKey = getWeekdayKey(new Date());
    const pillsContainer = document.getElementById('week-pills');
    pillsContainer.innerHTML = '';

    WEEKDAYS.forEach(function (dayKey) {
      const dateIso = weekDates[dayKey];
      const dayStats = getWorkoutStatsForDate(dateIso);
      const dayNum = parseISODate(dateIso).getDate();

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'day-pill';
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', dayKey === selectedWeekday ? 'true' : 'false');
      if (dayKey === selectedWeekday) btn.classList.add('active');
      if (dayKey === todayKey) btn.classList.add('is-today');
      if (dayStats.isDayDone) btn.classList.add('has-done');

      const nameSpan = document.createElement('span');
      nameSpan.className = 'day-pill-name';
      nameSpan.textContent = t('days.' + dayKey + '.short');

      const numSpan = document.createElement('span');
      numSpan.className = 'day-pill-num';
      numSpan.textContent = String(dayNum);

      const dotSpan = document.createElement('span');
      dotSpan.className = 'day-pill-dot';

      btn.appendChild(nameSpan);
      btn.appendChild(numSpan);
      btn.appendChild(dotSpan);

      btn.addEventListener('click', function () {
        selectedWeekday = dayKey;
        renderWorkoutsTab();
      });

      pillsContainer.appendChild(btn);
    });

    const activeDateIso = weekDates[selectedWeekday];
    const stats = getWorkoutStatsForDate(activeDateIso);

    document.getElementById('workout-day-title').textContent = t('days.' + selectedWeekday + '.full');
    document.getElementById('workout-today-badge').classList.toggle('hidden', selectedWeekday !== todayKey);

    if (stats.total > 0) {
      document.getElementById('workout-progress-subtitle').textContent = t('exercisesCompletedOf', {
        done: stats.doneCount,
        total: stats.total
      });
    } else {
      document.getElementById('workout-progress-subtitle').textContent =
        t('workoutTypes.' + stats.type) + ' · ' + (stats.isDayDone ? t('statusDone') : t('statusPending'));
    }

    document.getElementById('workout-day-bar').style.width = stats.pct + '%';

    const toggleDayBtn = document.getElementById('btn-toggle-day-complete');
    toggleDayBtn.classList.toggle('completed', stats.isDayDone);
    document.getElementById('btn-toggle-day-label').textContent = stats.isDayDone
      ? t('dayCompletedBadge')
      : t('markDayDone');

    document.querySelectorAll('#workout-type-chips .type-chip').forEach(function (chip) {
      chip.classList.toggle('active', chip.getAttribute('data-workout-type') === stats.type);
    });

    document.getElementById('exercises-list-heading').textContent =
      t('workoutTypes.' + stats.type);

    const container = document.getElementById('workout-exercises-container');
    container.innerHTML = '';

    if (stats.exercises.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'empty-card';

      const iconWrap = document.createElement('div');
      iconWrap.className = 'empty-icon';
      iconWrap.appendChild(createSvgIcon(stats.type === 'rest' ? 'sparkles' : 'dumbbell'));

      const title = document.createElement('h4');
      title.textContent = stats.type === 'rest' ? t('restDayTitle') : t('emptyExercisesTitle');

      const desc = document.createElement('p');
      desc.textContent = stats.type === 'rest' ? t('restDayDesc') : t('emptyExercisesDesc');

      empty.appendChild(iconWrap);
      empty.appendChild(title);
      empty.appendChild(desc);
      container.appendChild(empty);
      return;
    }

    const log = getReadOnlyDayLog(activeDateIso);
    const doneSet = new Set(log.completedExerciseIds);

    stats.exercises.forEach(function (ex) {
      const isDone = doneSet.has(ex.id) || stats.isDayDone && stats.doneCount === stats.total;
      const card = document.createElement('article');
      card.className = 'item-card' + (isDone ? ' done' : '');

      const checkBtn = document.createElement('button');
      checkBtn.type = 'button';
      checkBtn.className = 'check-btn';
      checkBtn.setAttribute('aria-pressed', isDone ? 'true' : 'false');
      checkBtn.setAttribute('aria-label', ex.name);
      checkBtn.appendChild(createSvgIcon('check'));
      checkBtn.addEventListener('click', function () {
        toggleExerciseComplete(activeDateIso, selectedWeekday, ex.id);
      });

      const body = document.createElement('div');
      body.className = 'item-body';

      const title = document.createElement('h4');
      title.className = 'item-title';
      title.textContent = ex.name;

      const meta = document.createElement('div');
      meta.className = 'item-meta';

      const setsPill = document.createElement('span');
      setsPill.className = 'meta-pill';
      setsPill.textContent = ex.sets + ' ' + t('setsUnit') + ' × ' + ex.reps + ' ' + t('repsUnit');

      const durPill = document.createElement('span');
      durPill.className = 'meta-pill';
      durPill.textContent = ex.duration + ' ' + t('minUnit');

      meta.appendChild(setsPill);
      meta.appendChild(durPill);

      body.appendChild(title);
      body.appendChild(meta);

      if (ex.notes) {
        const notes = document.createElement('p');
        notes.className = 'item-notes';
        notes.textContent = ex.notes;
        body.appendChild(notes);
      }

      const actions = document.createElement('div');
      actions.className = 'item-actions';

      const editBtn = document.createElement('button');
      editBtn.type = 'button';
      editBtn.className = 'action-icon';
      editBtn.setAttribute('aria-label', t('editBtn'));
      editBtn.appendChild(createSvgIcon('edit'));
      editBtn.addEventListener('click', function () {
        openExerciseModal(ex);
      });

      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'action-icon delete';
      delBtn.setAttribute('aria-label', t('deleteBtn'));
      delBtn.appendChild(createSvgIcon('trash'));
      delBtn.addEventListener('click', function () {
        deleteExercise(selectedWeekday, ex.id);
      });

      actions.appendChild(editBtn);
      actions.appendChild(delBtn);

      card.appendChild(checkBtn);
      card.appendChild(body);
      card.appendChild(actions);
      container.appendChild(card);
    });
  }

  function toggleExerciseComplete(dateIso, weekdayKey, exerciseId) {
    const log = ensureDayLog(dateIso);
    const planDay = state.workoutPlan[weekdayKey];
    const idx = log.completedExerciseIds.indexOf(exerciseId);

    if (idx === -1) {
      log.completedExerciseIds.push(exerciseId);
    } else {
      log.completedExerciseIds.splice(idx, 1);
    }

    const total = planDay ? planDay.exercises.length : 0;
    const validIds = new Set((planDay ? planDay.exercises : []).map(function (e) { return e.id; }));
    log.completedExerciseIds = log.completedExerciseIds.filter(function (id) { return validIds.has(id); });

    if (total > 0 && log.completedExerciseIds.length === total) {
      log.workoutDayCompleted = true;
      showToast(t('workoutCompletedToast'));
    } else {
      log.workoutDayCompleted = false;
    }

    saveState();
    renderAll();
  }

  function toggleWholeDayComplete() {
    const weekDates = getCurrentWeekDates();
    const dateIso = weekDates[selectedWeekday];
    const planDay = state.workoutPlan[selectedWeekday] || { type: 'rest', exercises: [] };
    const log = ensureDayLog(dateIso);
    const stats = getWorkoutStatsForDate(dateIso);

    if (stats.isDayDone) {
      log.workoutDayCompleted = false;
      log.completedExerciseIds = [];
    } else {
      log.workoutDayCompleted = true;
      log.completedExerciseIds = planDay.exercises.map(function (e) { return e.id; });
      showToast(t('workoutCompletedToast'));
    }

    saveState();
    renderAll();
  }

  function openExerciseModal(exercise) {
    const isEdit = Boolean(exercise);
    document.getElementById('modal-exercise-title').textContent = isEdit
      ? t('editExercise')
      : t('addExercise');
    document.getElementById('ex-edit-id').value = isEdit ? exercise.id : '';
    document.getElementById('ex-name').value = isEdit ? exercise.name : '';
    document.getElementById('ex-sets').value = isEdit ? exercise.sets : 3;
    document.getElementById('ex-reps').value = isEdit ? exercise.reps : 12;
    document.getElementById('ex-duration').value = isEdit ? exercise.duration : 10;
    document.getElementById('ex-notes').value = isEdit ? exercise.notes || '' : '';
    openModal('modal-exercise');
    setTimeout(function () {
      document.getElementById('ex-name').focus();
    }, 50);
  }

  function deleteExercise(weekdayKey, exerciseId) {
    const planDay = state.workoutPlan[weekdayKey];
    if (!planDay) return;
    planDay.exercises = planDay.exercises.filter(function (e) { return e.id !== exerciseId; });

    Object.keys(state.dailyLogs).forEach(function (dateIso) {
      const log = state.dailyLogs[dateIso];
      if (log && Array.isArray(log.completedExerciseIds)) {
        log.completedExerciseIds = log.completedExerciseIds.filter(function (id) {
          return id !== exerciseId;
        });
      }
    });

    saveState();
    showToast(t('deletedToast'));
    renderAll();
  }

  // --- Render Diet Tab ---
  function formatDateLabel(iso) {
    if (iso === todayIso) return t('today');
    if (iso === addDays(todayIso, -1)) return t('yesterday');
    if (iso === addDays(todayIso, 1)) return t('tomorrow');
    const dt = parseISODate(iso);
    const weekdayKey = getWeekdayKey(dt);
    return t('days.' + weekdayKey + '.full');
  }

  function renderDietTab() {
    const log = getReadOnlyDayLog(selectedDateIso);
    const totalCalories = getTotalCaloriesForDate(selectedDateIso);
    const calTarget = state.goals.calories;
    const calPct = Math.min(100, Math.round((totalCalories / calTarget) * 100));

    document.getElementById('diet-date-label').textContent = formatDateLabel(selectedDateIso);
    document.getElementById('diet-date-iso').textContent = selectedDateIso;
    document.getElementById('btn-jump-today').classList.toggle('hidden', selectedDateIso === todayIso);

    document.getElementById('diet-calories-summary').textContent = t('caloriesConsumed', {
      used: totalCalories,
      target: calTarget
    });

    const calBar = document.getElementById('diet-calories-bar');
    calBar.style.width = calPct + '%';
    calBar.classList.toggle('over', totalCalories > calTarget);

    const calStatus = document.getElementById('diet-calories-status');
    if (totalCalories > calTarget) {
      calStatus.textContent = t('caloriesOver', { over: totalCalories - calTarget });
      calStatus.classList.add('over');
    } else {
      calStatus.textContent = t('caloriesRemaining', { left: calTarget - totalCalories });
      calStatus.classList.remove('over');
    }

    // Water
    const waterGoal = state.goals.waterGlasses;
    const glasses = log.waterGlasses;
    const liters = ((glasses * GLASS_ML) / 1000).toFixed(2).replace(/\.?0+$/, '');
    document.getElementById('diet-water-summary').textContent = t('waterProgressText', {
      glasses: glasses,
      goal: waterGoal,
      liters: liters.indexOf('.') === -1 ? liters + '.0' : liters
    });
    document.getElementById('water-goal-badge').classList.toggle('hidden', glasses < waterGoal);

    const dropsWrap = document.getElementById('water-drops-row');
    dropsWrap.innerHTML = '';
    const visualDropCount = Math.min(Math.max(waterGoal, glasses), 16);
    for (let i = 0; i < visualDropCount; i += 1) {
      const drop = document.createElement('span');
      drop.className = 'water-drop' + (i < glasses ? ' filled' : '');
      drop.appendChild(createSvgIcon('drop'));
      dropsWrap.appendChild(drop);
    }

    // Meals
    const mealsContainer = document.getElementById('meals-container');
    mealsContainer.innerHTML = '';

    if (log.meals.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'empty-card';

      const iconWrap = document.createElement('div');
      iconWrap.className = 'empty-icon';
      iconWrap.appendChild(createSvgIcon('coffee'));

      const title = document.createElement('h4');
      title.textContent = t('emptyMealsTitle');

      const desc = document.createElement('p');
      desc.textContent = t('emptyMealsDesc');

      empty.appendChild(iconWrap);
      empty.appendChild(title);
      empty.appendChild(desc);
      mealsContainer.appendChild(empty);
      return;
    }

    MEAL_TYPES.forEach(function (mealType) {
      const items = log.meals.filter(function (m) { return m.mealType === mealType; });
      if (items.length === 0) return;

      const group = document.createElement('div');
      group.className = 'meal-group';

      const header = document.createElement('div');
      header.className = 'meal-group-header';

      const gTitle = document.createElement('h4');
      gTitle.className = 'meal-group-title';
      gTitle.textContent = t('mealTypes.' + mealType);

      const groupKcal = items.reduce(function (s, m) { return s + (Number(m.calories) || 0); }, 0);
      const gKcal = document.createElement('span');
      gKcal.className = 'meal-group-kcal';
      gKcal.textContent = groupKcal + ' ' + t('kcalUnit');

      header.appendChild(gTitle);
      header.appendChild(gKcal);
      group.appendChild(header);

      items.forEach(function (meal) {
        const row = document.createElement('div');
        row.className = 'meal-row';

        const info = document.createElement('div');
        info.className = 'meal-row-info';

        const nameEl = document.createElement('p');
        nameEl.className = 'meal-row-name';
        nameEl.textContent = meal.name;

        const kcalEl = document.createElement('span');
        kcalEl.className = 'meal-row-kcal';
        kcalEl.textContent = meal.calories + ' ' + t('kcalUnit');

        info.appendChild(nameEl);
        info.appendChild(kcalEl);

        const actions = document.createElement('div');
        actions.className = 'item-actions';

        const editBtn = document.createElement('button');
        editBtn.type = 'button';
        editBtn.className = 'action-icon';
        editBtn.setAttribute('aria-label', t('editBtn'));
        editBtn.appendChild(createSvgIcon('edit'));
        editBtn.addEventListener('click', function () {
          openMealModal(meal);
        });

        const delBtn = document.createElement('button');
        delBtn.type = 'button';
        delBtn.className = 'action-icon delete';
        delBtn.setAttribute('aria-label', t('deleteBtn'));
        delBtn.appendChild(createSvgIcon('trash'));
        delBtn.addEventListener('click', function () {
          deleteMeal(selectedDateIso, meal.id);
        });

        actions.appendChild(editBtn);
        actions.appendChild(delBtn);

        row.appendChild(info);
        row.appendChild(actions);
        group.appendChild(row);
      });

      mealsContainer.appendChild(group);
    });
  }

  function openMealModal(meal) {
    const isEdit = Boolean(meal);
    document.getElementById('modal-meal-title').textContent = isEdit ? t('editMeal') : t('addMeal');
    document.getElementById('meal-edit-id').value = isEdit ? meal.id : '';
    document.getElementById('meal-type').value = isEdit ? meal.mealType : 'breakfast';
    document.getElementById('meal-name').value = isEdit ? meal.name : '';
    document.getElementById('meal-calories').value = isEdit ? meal.calories : '';
    openModal('modal-meal');
    setTimeout(function () {
      document.getElementById('meal-name').focus();
    }, 50);
  }

  function deleteMeal(dateIso, mealId) {
    const log = ensureDayLog(dateIso);
    log.meals = log.meals.filter(function (m) { return m.id !== mealId; });
    saveState();
    showToast(t('deletedToast'));
    renderAll();
  }

  // --- Render Progress Tab ---
  function renderProgressTab() {
    const snapStats = getWorkoutStatsForDate(selectedDateIso);
    const snapCal = getTotalCaloriesForDate(selectedDateIso);
    const snapLog = getReadOnlyDayLog(selectedDateIso);

    document.getElementById('progress-snapshot-date').textContent =
      formatDateLabel(selectedDateIso) + ' (' + selectedDateIso + ')';
    document.getElementById('snap-workout').textContent = snapStats.pct + '%';
    document.getElementById('snap-calories').textContent = snapCal + ' ' + t('kcalUnit');
    document.getElementById('snap-water').textContent =
      snapLog.waterGlasses + '/' + state.goals.waterGlasses;

    // Weekly overview
    const weekDates = getCurrentWeekDates();
    let workoutsDone = 0;
    let totalPctSum = 0;
    let calDaysSum = 0;
    let calLoggedDays = 0;
    let waterGoalDays = 0;

    WEEKDAYS.forEach(function (dayKey) {
      const iso = weekDates[dayKey];
      const wStats = getWorkoutStatsForDate(iso);
      if (wStats.isDayDone) workoutsDone += 1;
      totalPctSum += wStats.pct;

      const cals = getTotalCaloriesForDate(iso);
      if (cals > 0) {
        calDaysSum += cals;
        calLoggedDays += 1;
      }

      const dLog = getReadOnlyDayLog(iso);
      if (dLog.waterGlasses >= state.goals.waterGlasses) {
        waterGoalDays += 1;
      }
    });

    const weeklyAvgPct = Math.round(totalPctSum / 7);
    const avgCal = calLoggedDays > 0 ? Math.round(calDaysSum / calLoggedDays) : 0;

    document.getElementById('week-workouts-done').textContent = workoutsDone + ' / 7';
    document.getElementById('week-completion-pct').textContent = weeklyAvgPct + '%';
    document.getElementById('week-avg-calories').textContent = avgCal + ' ' + t('kcalUnit');
    document.getElementById('week-water-days').textContent = waterGoalDays + ' / 7';

    // 30-day tracker
    const streaks = computeStreaks();
    document.getElementById('prog-current-streak').textContent =
      streaks.currentStreak + ' ' + (streaks.currentStreak === 1 ? t('dayUnit') : t('daysUnit'));
    document.getElementById('prog-best-streak').textContent =
      streaks.bestStreak + ' ' + (streaks.bestStreak === 1 ? t('dayUnit') : t('daysUnit'));
    document.getElementById('prog-active-30').textContent = streaks.activeDays30 + ' / 30';

    const grid = document.getElementById('heatmap-30');
    grid.innerHTML = '';

    for (let i = 29; i >= 0; i -= 1) {
      const iso = addDays(todayIso, -i);
      const level = getDayConsistencyLevel(iso);
      const dayNum = parseISODate(iso).getDate();

      const cell = document.createElement('button');
      cell.type = 'button';
      cell.className = 'heat-cell level-' + level + (iso === selectedHeatmapIso ? ' selected' : '');
      cell.textContent = String(dayNum);
      cell.setAttribute('aria-label', iso);
      cell.addEventListener('click', function () {
        selectedHeatmapIso = iso;
        renderProgressTab();
      });

      grid.appendChild(cell);
    }

    renderHeatmapDayDetail(selectedHeatmapIso);
  }

  function renderHeatmapDayDetail(iso) {
    const box = document.getElementById('heatmap-day-detail');
    if (!iso) {
      box.textContent = t('dayDetailPrompt');
      return;
    }
    const wStats = getWorkoutStatsForDate(iso);
    const cals = getTotalCaloriesForDate(iso);
    const log = getReadOnlyDayLog(iso);

    box.textContent = t('dayDetailSummary', {
      date: iso,
      workout: wStats.isDayDone ? t('statusDone') : wStats.pct + '%',
      calories: cals,
      water: log.waterGlasses
    });
  }

  // --- Social Share ---
  function generateShareCaption(lang) {
    const tr = function (key, vars) {
      return I18n.t(lang, key, vars);
    };

    const todayWorkout = getWorkoutStatsForDate(todayIso);
    const todayCals = getTotalCaloriesForDate(todayIso);
    const todayLog = getReadOnlyDayLog(todayIso);
    const streaks = computeStreaks();

    const weekDates = getCurrentWeekDates();
    let workoutsDone = 0;
    WEEKDAYS.forEach(function (k) {
      if (getWorkoutStatsForDate(weekDates[k]).isDayDone) workoutsDone += 1;
    });

    const liters = ((todayLog.waterGlasses * GLASS_ML) / 1000).toFixed(1);
    const workoutStatusText = todayWorkout.isDayDone
      ? tr('statusDone') + ' (100%)'
      : todayWorkout.pct + '%';

    const lines = [
      '💪 ' + tr('shareTemplateTitle') + ' (' + todayIso + ')',
      '',
      '🏋️ ' + tr('shareTemplateWorkout') + ': ' + tr('workoutTypes.' + todayWorkout.type) + ' — ' + workoutStatusText,
      '🔥 ' + tr('shareTemplateCalories') + ': ' + todayCals + ' / ' + state.goals.calories + ' ' + tr('kcalUnit'),
      '💧 ' + tr('shareTemplateWater') + ': ' + todayLog.waterGlasses + '/' + state.goals.waterGlasses + ' ' + tr('glassesUnit') + ' (' + liters + ' ' + tr('litersUnit') + ')',
      '📅 ' + tr('shareTemplateWeek') + ': ' + workoutsDone + '/7',
      '⚡ ' + tr('shareTemplateStreak') + ': ' + streaks.currentStreak + ' ' + (streaks.currentStreak === 1 ? tr('dayUnit') : tr('daysUnit')),
      '',
      tr('shareHashtags')
    ];

    return lines.join('\n');
  }

  function openShareModal() {
    const langSelect = document.getElementById('share-lang-select');
    langSelect.value = state.lang;
    document.getElementById('share-text-preview').value = generateShareCaption(state.lang);
    openModal('modal-share');
  }

  function copyTextWithFallback(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).catch(function () {
        return legacyCopy(text);
      });
    }
    return Promise.resolve(legacyCopy(text));
  }

  function legacyCopy(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
    } catch (e) {
      // Ignore if unsupported
    }
    document.body.removeChild(ta);
  }

  // --- Navigation ---
  function switchTab(tabName) {
    activeTab = tabName;
    document.querySelectorAll('.tab-view').forEach(function (sec) {
      sec.classList.toggle('active', sec.id === 'view-' + tabName);
    });
    document.querySelectorAll('.nav-item').forEach(function (btn) {
      btn.classList.toggle('active', btn.getAttribute('data-tab') === tabName);
    });
  }

  function renderAll() {
    applyDirectionAndTheme();
    applyStaticTranslations();
    renderSummaryStrip();
    renderWorkoutsTab();
    renderDietTab();
    renderProgressTab();
  }

  // --- Event Binding ---
  function bindEvents() {
    // Language switcher
    document.querySelectorAll('.lang-chip').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const nextLang = btn.getAttribute('data-lang');
        if (I18n.SUPPORTED_LANGS.indexOf(nextLang) === -1) return;
        state.lang = nextLang;
        syncStarterExercisesToLanguage(state.workoutPlan, nextLang);
        saveState();
        renderAll();
      });
    });

    // Theme toggle
    document.getElementById('btn-theme-toggle').addEventListener('click', function () {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
      saveState();
      renderAll();
    });

    // Bottom Nav
    document.querySelectorAll('.nav-item').forEach(function (btn) {
      btn.addEventListener('click', function () {
        switchTab(btn.getAttribute('data-tab'));
      });
    });

    // Workout Type Selector
    document.querySelectorAll('#workout-type-chips .type-chip').forEach(function (chip) {
      chip.addEventListener('click', function () {
        const nextType = chip.getAttribute('data-workout-type');
        if (WORKOUT_TYPES.indexOf(nextType) === -1) return;
        if (!state.workoutPlan[selectedWeekday]) {
          state.workoutPlan[selectedWeekday] = { type: nextType, exercises: [] };
        } else {
          state.workoutPlan[selectedWeekday].type = nextType;
        }
        saveState();
        renderAll();
      });
    });

    // Toggle whole workout day complete
    document.getElementById('btn-toggle-day-complete').addEventListener('click', toggleWholeDayComplete);

    // Add exercise
    document.getElementById('btn-add-exercise').addEventListener('click', function () {
      openExerciseModal(null);
    });

    // Exercise Form Submit
    document.getElementById('form-exercise').addEventListener('submit', function (e) {
      e.preventDefault();
      const editId = document.getElementById('ex-edit-id').value.trim();
      const name = document.getElementById('ex-name').value.trim();
      const sets = Math.max(1, parseInt(document.getElementById('ex-sets').value, 10) || 1);
      const reps = Math.max(1, parseInt(document.getElementById('ex-reps').value, 10) || 1);
      const duration = Math.max(1, parseInt(document.getElementById('ex-duration').value, 10) || 5);
      const notes = document.getElementById('ex-notes').value.trim();

      if (!name) {
        showToast(t('validationRequired'));
        return;
      }

      if (!state.workoutPlan[selectedWeekday]) {
        state.workoutPlan[selectedWeekday] = { type: 'strength', exercises: [] };
      }

      const list = state.workoutPlan[selectedWeekday].exercises;
      if (editId) {
        const target = list.find(function (item) { return item.id === editId; });
        if (target) {
          target.name = name;
          target.sets = sets;
          target.reps = reps;
          target.duration = duration;
          target.notes = notes;
          target.starterSynced = false;
        }
      } else {
        list.push({
          id: uid('ex'),
          starterKey: null,
          starterSynced: false,
          name: name,
          sets: sets,
          reps: reps,
          duration: duration,
          notes: notes
        });
        // If day was marked rest and user adds an exercise, switch to strength automatically if desired
        if (state.workoutPlan[selectedWeekday].type === 'rest') {
          state.workoutPlan[selectedWeekday].type = 'strength';
        }
      }

      saveState();
      closeModal('modal-exercise');
      showToast(t('savedToast'));
      renderAll();
    });

    // Diet Date Nav
    document.getElementById('btn-prev-date').addEventListener('click', function () {
      selectedDateIso = addDays(selectedDateIso, -1);
      renderDietTab();
      renderProgressTab();
    });

    document.getElementById('btn-next-date').addEventListener('click', function () {
      selectedDateIso = addDays(selectedDateIso, 1);
      renderDietTab();
      renderProgressTab();
    });

    document.getElementById('btn-jump-today').addEventListener('click', function () {
      selectedDateIso = todayIso;
      renderDietTab();
      renderProgressTab();
    });

    // Water Controls
    document.getElementById('btn-water-plus').addEventListener('click', function () {
      const log = ensureDayLog(selectedDateIso);
      log.waterGlasses = Math.min(30, log.waterGlasses + 1);
      saveState();
      renderAll();
    });

    document.getElementById('btn-water-minus').addEventListener('click', function () {
      const log = ensureDayLog(selectedDateIso);
      log.waterGlasses = Math.max(0, log.waterGlasses - 1);
      saveState();
      renderAll();
    });

    // Add Meal
    document.getElementById('btn-add-meal').addEventListener('click', function () {
      openMealModal(null);
    });

    // Meal Form Submit
    document.getElementById('form-meal').addEventListener('submit', function (e) {
      e.preventDefault();
      const editId = document.getElementById('meal-edit-id').value.trim();
      const mealType = document.getElementById('meal-type').value;
      const name = document.getElementById('meal-name').value.trim();
      const calories = Math.max(0, parseInt(document.getElementById('meal-calories').value, 10) || 0);

      if (!name) {
        showToast(t('validationRequired'));
        return;
      }

      const log = ensureDayLog(selectedDateIso);
      if (editId) {
        const target = log.meals.find(function (m) { return m.id === editId; });
        if (target) {
          target.mealType = MEAL_TYPES.indexOf(mealType) !== -1 ? mealType : 'snack';
          target.name = name;
          target.calories = calories;
        }
      } else {
        log.meals.push({
          id: uid('meal'),
          mealType: MEAL_TYPES.indexOf(mealType) !== -1 ? mealType : 'snack',
          name: name,
          calories: calories
        });
      }

      saveState();
      closeModal('modal-meal');
      showToast(t('savedToast'));
      renderAll();
    });

    // Goals Modal
    function openGoalsModal() {
      document.getElementById('goal-calories').value = state.goals.calories;
      document.getElementById('goal-water').value = state.goals.waterGlasses;
      openModal('modal-goals');
    }

    document.getElementById('btn-open-goals').addEventListener('click', openGoalsModal);
    document.getElementById('btn-edit-calorie-target').addEventListener('click', openGoalsModal);

    document.getElementById('form-goals').addEventListener('submit', function (e) {
      e.preventDefault();
      const cal = parseInt(document.getElementById('goal-calories').value, 10);
      const wat = parseInt(document.getElementById('goal-water').value, 10);
      if (!cal || cal < 800 || !wat || wat < 1) {
        showToast(t('validationRequired'));
        return;
      }
      state.goals.calories = cal;
      state.goals.waterGlasses = wat;
      saveState();
      closeModal('modal-goals');
      showToast(t('goalUpdatedToast'));
      renderAll();
    });

    // Share Modal
    document.getElementById('btn-open-share').addEventListener('click', openShareModal);
    document.getElementById('share-lang-select').addEventListener('change', function (e) {
      document.getElementById('share-text-preview').value = generateShareCaption(e.target.value);
    });

    document.getElementById('btn-copy-share').addEventListener('click', function () {
      const text = document.getElementById('share-text-preview').value;
      copyTextWithFallback(text).then(function () {
        showToast(t('copiedToast'));
      });
    });

    document.getElementById('btn-native-share').addEventListener('click', function () {
      const text = document.getElementById('share-text-preview').value;
      if (navigator.share) {
        navigator.share({
          title: t('appName'),
          text: text
        }).catch(function () {
          // User cancelled native share
        });
      } else {
        copyTextWithFallback(text).then(function () {
          showToast(t('copiedToast'));
        });
      }
    });

    // Reset / Clear Data
    document.getElementById('btn-restore-sample').addEventListener('click', function () {
      askConfirm(t('confirmResetSample'), 'saveBtn', function () {
        state.workoutPlan = buildStarterWorkoutPlan(state.lang);
        saveState();
        showToast(t('savedToast'));
        renderAll();
      });
    });

    document.getElementById('btn-clear-all').addEventListener('click', function () {
      askConfirm(t('confirmClearAll'), 'deleteBtn', function () {
        const keepLang = state.lang;
        const keepTheme = state.theme;
        state = createDefaultState();
        state.lang = keepLang;
        state.theme = keepTheme;
        state.workoutPlan = buildStarterWorkoutPlan(keepLang);
        saveState();
        selectedDateIso = todayIso;
        selectedWeekday = getWeekdayKey(new Date());
        selectedHeatmapIso = todayIso;
        showToast(t('deletedToast'));
        renderAll();
      });
    });

    // Confirm Modal OK
    document.getElementById('btn-confirm-ok').addEventListener('click', function () {
      const cb = confirmCallback;
      confirmCallback = null;
      closeModal('modal-confirm');
      if (typeof cb === 'function') cb();
    });

    // Close Modal Buttons & Backdrop Click
    document.querySelectorAll('.close-modal').forEach(function (btn) {
      btn.addEventListener('click', function () {
        closeModal(btn.getAttribute('data-close'));
      });
    });

    document.querySelectorAll('.modal-backdrop').forEach(function (backdrop) {
      backdrop.addEventListener('click', function (e) {
        if (e.target === backdrop) {
          backdrop.classList.add('hidden');
        }
      });
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        document.querySelectorAll('.modal-backdrop:not(.hidden)').forEach(function (m) {
          m.classList.add('hidden');
        });
      }
    });
  }

  // --- Init ---
  document.addEventListener('DOMContentLoaded', function () {
    syncStarterExercisesToLanguage(state.workoutPlan, state.lang);
    bindEvents();
    renderAll();
  });
})();
