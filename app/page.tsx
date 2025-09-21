"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Progress } from "@/components/ui/progress"

interface Recipe {
  name: string
  calories: number
  protein: number
  fat: number
  carbs: number
  cookTime: string
  category: string
  image: string
  ingredients: string[]
  instructions: string[]
}

interface FormData {
  name: string
  email: string
  password: string
  height: string
  weight: string
  gender: string
}

interface UserStats {
  totalWorkouts: number
  totalCalories: number
  currentWeight: number
  targetWeight: number
  weeklyGoal: number
  completedWorkouts: number
}

interface LoggedMeal {
  name: string
  calories: number
  protein: number
  fat: number
  carbs: number
  time: string
  icon: string
}

interface Exercise {
  id: string
  name: string
  category: string
  duration: number
  calories: number
  difficulty: "Легкий" | "Средний" | "Сложный"
  description: string
  instructions: string[]
}

interface Meal {
  id: string
  name: string
  calories: number
  protein: number
  carbs: number
  fat: number
  image: string
  category: "breakfast" | "lunch" | "dinner" | "snack"
}

interface LoggedMeal {
  meal: Meal
  timestamp: Date
  quantity: number
}

export default function FitnessApp() {
  const [isDarkMode, setIsDarkMode] = useState(false)

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme")
    if (savedTheme) {
      setIsDarkMode(savedTheme === "dark")
    }
  }, [])

  const toggleTheme = () => {
    const newTheme = !isDarkMode
    setIsDarkMode(newTheme)
    localStorage.setItem("theme", newTheme ? "dark" : "light")
  }

  const themeClasses = {
    background: isDarkMode ? "bg-gray-900" : "bg-gradient-to-br from-slate-50 to-blue-50",
    cardBg: isDarkMode ? "bg-gray-800" : "bg-white",
    headerBg: isDarkMode ? "bg-gray-800/90" : "bg-white/90",
    text: isDarkMode ? "text-white" : "text-slate-800",
    textSecondary: isDarkMode ? "text-gray-300" : "text-slate-600",
    textMuted: isDarkMode ? "text-gray-400" : "text-slate-500",
    border: isDarkMode ? "border-gray-700" : "border-slate-200",
    navBg: isDarkMode ? "bg-gray-800/95" : "bg-white/95",
  }

  const [currentPage, setCurrentPage] = useState("home")
  const [selectedExercise, setSelectedExercise] = useState<string | null>(null)
  const [selectedWorkout, setSelectedWorkout] = useState<string | null>(null)
  const [selectedChallenge, setSelectedChallenge] = useState<string | null>(null)
  const [dailySteps, setDailySteps] = useState(0)
  const [waterIntake, setWaterIntake] = useState(0)
  const [isLoading, setIsLoading] = useState(false)
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null)
  const [selectedCategory, setSelectedCategory] = useState("Все")

  const [isRegistered, setIsRegistered] = useState(false)
  const [userStats, setUserStats] = useState<UserStats>({
    totalWorkouts: 0,
    totalCalories: 0,
    currentWeight: 0,
    targetWeight: 0,
    weeklyGoal: 0,
    completedWorkouts: 0,
  })

  const [dailyCalories, setDailyCalories] = useState(0)
  const [targetCalories] = useState(2000)
  const [macros, setMacros] = useState({ protein: 0, fat: 0, carbs: 0 })
  const [loggedMeals, setLoggedMeals] = useState<LoggedMeal[]>([])
  const [selectedExerciseObj, setSelectedExerciseObj] = useState<Exercise | null>(null)
  const [isRegistrationDisabled, setIsRegistrationDisabled] = useState(false)

  useEffect(() => {
    const registrationStatus = localStorage.getItem("isRegistered")
    const savedStats = localStorage.getItem("userStats")

    if (registrationStatus === "true") {
      setIsRegistered(true)
    }

    if (savedStats) {
      setUserStats(JSON.parse(savedStats))
    }
  }, [])

  const handlePageChange = (page: string) => {
    setCurrentPage(page)
    setSelectedExercise(null)
    setSelectedWorkout(null)
    setSelectedChallenge(null)
  }

  useEffect(() => {
    setDailySteps(8547)
  }, [])

  const startExercise = (exerciseName: string) => {
    setSelectedExercise(exerciseName)
    setCurrentPage("workout")
  }

  const completeExercise = (exerciseName: string, caloriesBurned: number, duration: number) => {
    setUserStats((prev) => ({
      ...prev,
      totalWorkouts: prev.totalWorkouts + 1,
      totalCaloriesBurned: prev.totalCalories + caloriesBurned,
      totalExerciseTime: prev.totalWorkouts + duration,
      currentStreak: prev.currentWeight + 1,
    }))
    alert(`Упражнение "${exerciseName}" завершено! Сожжено ${caloriesBurned} ккал за ${duration} минут.`)
    handlePageChange("exercises")
  }

  const completeWorkout = () => {
    alert("Тренировка завершена! Отличная работа!")
    handlePageChange("exercises")
  }

  const acceptChallenge = (challengeTitle: string) => {
    setSelectedChallenge(challengeTitle)
    alert(`Вы приняли вызов: ${challengeTitle}! Удачи!`)
  }

  const logMeal = (recipe: Recipe) => {
    const currentTime = new Date().toLocaleTimeString("ru-RU", {
      hour: "2-digit",
      minute: "2-digit",
    })

    const mealIcon =
      recipe.category === "Завтрак"
        ? "🥣"
        : recipe.category === "Обед"
          ? "🍗"
          : recipe.category === "Ужин"
            ? "🥗"
            : "🥤"

    const newMeal: LoggedMeal = {
      meal: {
        id: recipe.name, // or generate a unique id if needed
        name: recipe.name,
        calories: recipe.calories,
        protein: recipe.protein,
        carbs: recipe.carbs,
        fat: recipe.fat,
        image: recipe.image,
        category: recipe.category as "breakfast" | "lunch" | "dinner" | "snack"
      },
      timestamp: new Date(),
      quantity: 1 // default to 1, or set as needed
      ,
      name: "",
      calories: 0,
      protein: 0,
      fat: 0,
      carbs: 0,
      time: "",
      icon: ""
    }

    setLoggedMeals((prev) => [newMeal, ...prev])
    setDailyCalories((prev) => prev + recipe.calories)
    setMacros((prev) => ({
      protein: prev.protein + recipe.protein,
      fat: prev.fat + recipe.fat,
      carbs: prev.carbs + recipe.carbs,
    }))

    alert(`Блюдо "${recipe.name}" добавлено в ваш дневник питания!`)
  }

  const recipes: Recipe[] = [
    {
      name: "Овсянка с бананом и орехами",
      calories: 320,
      protein: 12,
      fat: 8,
      carbs: 52,
      cookTime: "10 мин",
      category: "Завтрак",
      image: "/oatmeal-with-banana-and-nuts-breakfast.jpg",
      ingredients: ["80г овсяных хлопьев", "1 банан", "30г грецких орехов", "250мл молока", "1 ч.л. меда"],
      instructions: [
        "Залейте овсяные хлопья горячим молоком",
        "Дайте настояться 5 минут",
        "Нарежьте банан кружочками",
        "Измельчите орехи",
        "Добавьте банан, орехи и мед",
      ],
    },
    {
      name: "Блинчики с творогом",
      calories: 280,
      protein: 16,
      fat: 10,
      carbs: 32,
      cookTime: "15 мин",
      category: "Завтрак",
      image: "/pancakes-with-cottage-cheese.jpg",
      ingredients: ["2 яйца", "200г творога", "3 ст.л. муки", "1 ст.л. сахара", "Щепотка соли", "Масло для жарки"],
      instructions: [
        "Смешайте яйца с творогом",
        "Добавьте муку, сахар и соль",
        "Замесите однородное тесто",
        "Жарьте блинчики на сковороде",
        "Подавайте с медом или ягодами",
      ],
    },
    {
      name: "Омлет с овощами",
      calories: 220,
      protein: 18,
      fat: 14,
      carbs: 8,
      cookTime: "12 мин",
      category: "Завтрак",
      image: "/vegetable-omelet.jpg",
      ingredients: ["3 яйца", "1 помидор", "1/2 болгарского перца", "50г сыра", "Зелень", "Масло"],
      instructions: [
        "Взбейте яйца с солью",
        "Нарежьте овощи мелкими кубиками",
        "Обжарьте овощи на сковороде",
        "Залейте яйцами и готовьте 5 минут",
        "Посыпьте сыром и зеленью",
      ],
    },
    {
      name: "Куриная грудка с киноа",
      calories: 450,
      protein: 35,
      fat: 12,
      carbs: 38,
      cookTime: "25 мин",
      category: "Обед",
      image: "/grilled-chicken-breast-with-quinoa.jpg",
      ingredients: [
        "150г куриной грудки",
        "100г киноа",
        "1 огурец",
        "1 помидор",
        "2 ст.л. оливкового масла",
        "Специи по вкусу",
      ],
      instructions: [
        "Отварите киноа в подсоленной воде 15 минут",
        "Обжарьте куриную грудку со специями",
        "Нарежьте овощи кубиками",
        "Смешайте все ингредиенты",
        "Заправьте оливковым маслом",
      ],
    },
    {
      name: "Борщ с говядиной",
      calories: 380,
      protein: 22,
      fat: 15,
      carbs: 35,
      cookTime: "45 мин",
      category: "Обед",
      image: "/beef-borscht.jpg",
      ingredients: ["200г говядины", "1 свекла", "1 морковь", "1 луковица", "200г капусты", "2 картофелины", "Сметана"],
      instructions: [
        "Отварите говядину до готовности",
        "Натрите свеклу и морковь",
        "Обжарьте овощи на сковороде",
        "Добавьте в бульон овощи и картофель",
        "Варите 20 минут, подавайте со сметаной",
      ],
    },
    {
      name: "Паста с креветками",
      calories: 420,
      protein: 28,
      fat: 16,
      carbs: 42,
      cookTime: "20 мин",
      category: "Обед",
      image: "/shrimp-pasta.png",
      ingredients: ["100г пасты", "200г креветок", "2 зубчика чеснока", "1 помидор", "Оливковое масло", "Зелень"],
      instructions: [
        "Отварите пасту до готовности",
        "Обжарьте чеснок в масле",
        "Добавьте креветки и помидоры",
        "Смешайте с пастой",
        "Посыпьте зеленью перед подачей",
      ],
    },
    {
      name: "Тунец с салатом из нута",
      calories: 420,
      protein: 32,
      fat: 14,
      carbs: 35,
      cookTime: "15 мин",
      category: "Обед",
      image: "/tuna-with-chickpea-salad.jpg",
      ingredients: [
        "150г консервированного тунца",
        "200г вареного нута",
        "1 огурец",
        "2 помидора черри",
        "Красный лук",
        "Оливковое масло",
      ],
      instructions: [
        "Слейте жидкость с тунца",
        "Нарежьте овощи мелкими кубиками",
        "Смешайте нут с овощами",
        "Добавьте тунец",
        "Заправьте маслом и специями",
      ],
    },
    {
      name: "Лосось на пару с овощами",
      calories: 380,
      protein: 28,
      fat: 18,
      carbs: 22,
      cookTime: "20 мин",
      category: "Ужин",
      image: "/steamed-salmon-with-vegetables.jpg",
      ingredients: ["150г филе лосося", "200г брокколи", "1 морковь", "1 кабачок", "Лимон", "Зелень"],
      instructions: [
        "Подготовьте пароварку",
        "Нарежьте овощи крупными кусками",
        "Готовьте лосось на пару 12 минут",
        "Добавьте овощи и готовьте еще 8 минут",
        "Подавайте с лимоном и зеленью",
      ],
    },
    {
      name: "Гречка с грибами",
      calories: 310,
      protein: 12,
      fat: 9,
      carbs: 48,
      cookTime: "25 мин",
      category: "Ужин",
      image: "/buckwheat-with-mushrooms.jpg",
      ingredients: ["100г гречки", "200г шампиньонов", "1 луковица", "2 ст.л. растительного масла", "Зелень", "Специи"],
      instructions: [
        "Отварите гречку до готовности",
        "Обжарьте лук до золотистого цвета",
        "Добавьте нарезанные грибы",
        "Тушите 10 минут",
        "Смешайте с гречкой и зеленью",
      ],
    },
    {
      name: "Запеченная треска с картофелем",
      calories: 340,
      protein: 26,
      fat: 8,
      carbs: 38,
      cookTime: "35 мин",
      category: "Ужин",
      image: "/baked-cod-with-potatoes.jpg",
      ingredients: ["150г трески", "3 картофелины", "1 луковица", "1 морковь", "Лимон", "Специи"],
      instructions: [
        "Нарежьте картофель кружочками",
        "Выложите в форму с овощами",
        "Сверху положите рыбу",
        "Запекайте в духовке 30 минут при 180°C",
        "Подавайте с лимоном",
      ],
    },
    {
      name: "Греческий йогурт с ягодами",
      calories: 180,
      protein: 15,
      fat: 5,
      carbs: 20,
      cookTime: "5 мин",
      category: "Перекус",
      image: "/greek-yogurt-berries.png",
      ingredients: [
        "200г греческого йогурта",
        "100г смешанных ягод",
        "1 ст.л. меда",
        "30г миндальных хлопьев",
        "Мята для украшения",
      ],
      instructions: [
        "Выложите йогурт в миску",
        "Добавьте свежие ягоды",
        "Полейте медом",
        "Посыпьте миндальными хлопьями",
        "Украсьте листиками мяты",
      ],
    },
    {
      name: "Творожная запеканка",
      calories: 250,
      protein: 18,
      fat: 8,
      carbs: 24,
      cookTime: "30 мин",
      category: "Перекус",
      image: "/cottage-cheese-casserole.jpg",
      ingredients: ["300г творога", "2 яйца", "3 ст.л. манки", "2 ст.л. сахара", "Ванилин", "Изюм"],
      instructions: [
        "Смешайте творог с яйцами",
        "Добавьте манку и сахар",
        "Всыпьте ванилин и изюм",
        "Выпекайте в духовке 25 минут при 180°C",
        "Подавайте теплой",
      ],
    },
    {
      name: "Протеиновые шарики",
      calories: 160,
      protein: 12,
      fat: 8,
      carbs: 12,
      cookTime: "15 мин",
      category: "Перекус",
      image: "/protein-balls.jpg",
      ingredients: ["100г овсяных хлопьев", "50г арахисовой пасты", "30г меда", "30г семян чиа", "Кокосовая стружка"],
      instructions: [
        "Измельчите овсяные хлопья",
        "Смешайте с арахисовой пастой и медом",
        "Добавьте семена чиа",
        "Сформируйте шарики",
        "Обваляйте в кокосовой стружке",
      ],
    },
    {
      name: "Смузи с бананом и шпинатом",
      calories: 140,
      protein: 6,
      fat: 2,
      carbs: 28,
      cookTime: "5 мин",
      category: "Перекус",
      image: "/green-smoothie.png",
      ingredients: ["1 банан", "50г шпината", "200мл миндального молока", "1 ч.л. меда", "Лед"],
      instructions: [
        "Очистите банан",
        "Промойте шпинат",
        "Взбейте все в блендере",
        "Добавьте лед по вкусу",
        "Подавайте сразу",
      ],
    },
    {
      name: "Смузи-боул с авокадо",
      calories: 290,
      protein: 8,
      fat: 16,
      carbs: 32,
      cookTime: "10 мин",
      category: "Завтрак",
      image: "/avocado-smoothie-bowl.jpg",
      ingredients: ["1 авокадо", "1 банан", "200мл кокосового молока", "1 ст.л. семян чиа", "Ягоды для украшения"],
      instructions: [
        "Взбейте авокадо с бананом в блендере",
        "Добавьте кокосовое молоко",
        "Перелейте в миску",
        "Посыпьте семенами чиа",
        "Украсьте свежими ягодами",
      ],
    },
  ]

  const Home = () => {
    return (
      <div className={`min-h-screen ${themeClasses.background}`}>
        <header
          className={`${themeClasses.headerBg} backdrop-blur-sm border-b ${themeClasses.border} sticky top-0 z-20`}
        >
          <div className="max-w-md mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-green-500 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-lg">F</span>
                </div>
                <div>
                  <h1 className={`text-xl font-bold ${themeClasses.text}`}>FitTracker</h1>
                  <p className={`text-xs ${themeClasses.textMuted}`}>Ваш путь к здоровью</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <button
                  onClick={toggleTheme}
                  className={`w-8 h-8 ${isDarkMode ? "bg-gray-700" : "bg-slate-100"} rounded-full flex items-center justify-center transition-colors`}
                >
                  <span className="text-xs">{isDarkMode ? "☀️" : "🌙"}</span>
                </button>
                <div
                  className={`w-8 h-8 ${isDarkMode ? "bg-gray-700" : "bg-slate-100"} rounded-full flex items-center justify-center`}
                >
                  <span className="text-xs">🔔</span>
                </div>
                <div
                  className={`w-8 h-8 ${isDarkMode ? "bg-gray-700" : "bg-slate-100"} rounded-full flex items-center justify-center`}
                >
                  <span className="text-xs">👤</span>
                </div>
              </div>
            </div>
          </div>
        </header>

        <div className="max-w-md mx-auto px-4 py-8">
          <div className="text-center mb-8">
            <h2 className={`text-2xl font-bold ${themeClasses.text} mb-2`}>Добро пожаловать в FitTracker!</h2>
            <p className={`${themeClasses.textSecondary}`}>Начните свой путь к здоровому образу жизни</p>
          </div>

          <Card className={`${themeClasses.cardBg} ${themeClasses.border} mb-6 shadow-lg`}>
            <CardHeader className="pb-3">
              <CardTitle className={`text-lg ${themeClasses.text} flex items-center justify-between`}>
                <span>Калории сегодня</span>
                <span className="text-2xl">🔥</span>
              </CardTitle>
            </CardHeader>
           <CardContent>
  <div className="space-y-4">
    {/* Total Calories */}
    <div className="text-center">
      <div className="text-3xl font-bold">
        {loggedMeals.reduce(
          (sum, meal) => sum + ((meal.meal?.calories ?? 0) * (meal.quantity ?? 0)),
          0
        ).toFixed(0)}
      </div>
      <div className="text-sm text-gray-500">из 2000 ккал</div>
      <Progress
        value={
          (loggedMeals.reduce(
            (sum, meal) => sum + ((meal.meal?.calories ?? 0) * (meal.quantity ?? 0)),
            0
          ) /
            2000) *
          100
        }
        className="mt-2"
      />
    </div>

    {/* Macros */}
    <div className="grid grid-cols-3 gap-4 text-center">
      <div>
        <div className="text-lg font-semibold">
          {loggedMeals
            .reduce(
              (sum, meal) => sum + ((meal.meal?.protein ?? 0) * (meal.quantity ?? 0)),
              0
            )
            .toFixed(0)}
          г
        </div>
        <div className="text-xs text-gray-500">Белки</div>
      </div>
      <div>
        <div className="text-lg font-semibold">
          {loggedMeals
            .reduce(
              (sum, meal) => sum + ((meal.meal?.carbs ?? 0) * (meal.quantity ?? 0)),
              0
            )
            .toFixed(0)}
          г
        </div>
        <div className="text-xs text-gray-500">Углеводы</div>
      </div>
      <div>
        <div className="text-lg font-semibold">
          {loggedMeals
            .reduce(
              (sum, meal) => sum + ((meal.meal?.fat ?? 0) * (meal.quantity ?? 0)),
              0
            )
            .toFixed(0)}
          г
        </div>
        <div className="text-xs text-gray-500">Жиры</div>
      </div>
    </div>

    {/* Recent Meals */}
    {loggedMeals.length > 0 && (
      <div className="mt-4">
        <h4 className="text-sm font-medium text-gray-700 mb-2">
          Последние приемы пищи:
        </h4>
        <div className="space-y-2">
          {loggedMeals
            .slice(-3)
            .map((loggedMeal, index) => (
              <div
                key={index}
                className={`flex justify-between items-center text-sm p-2 bg-slate-50 rounded`}
              >
                <span className="text-gray-700">{loggedMeal.meal?.name}</span>
                <span className="text-gray-900">
                  {((loggedMeal.meal?.calories ?? 0) * (loggedMeal.quantity ?? 0)).toFixed(0)}{" "}
                  ккал
                </span>
              </div>
            ))}
        </div>
      </div>
    )}
  </div>
</CardContent>

          </Card>

          <div className="grid grid-cols-2 gap-4 mb-8">
            <Card
              className={`${themeClasses.cardBg} ${themeClasses.border} cursor-pointer hover:shadow-lg transition-all duration-300 hover:scale-105`}
              onClick={() => handlePageChange("exercises")}
            >
              <CardContent className="p-4 text-center">
                <div className="text-3xl mb-2">💪</div>
                <h3 className={`font-semibold ${themeClasses.text} mb-1`}>Упражнения</h3>
                <p className={`text-xs ${themeClasses.textMuted}`}>Тренировки</p>
                <div className={`text-lg font-bold ${themeClasses.text} mt-2`}>{userStats.totalWorkouts}</div>
              </CardContent>
            </Card>

            <Card
              className={`${themeClasses.cardBg} ${themeClasses.border} cursor-pointer hover:shadow-lg transition-all duration-300 hover:scale-105`}
              onClick={() => handlePageChange("meals")}
            >
              <CardContent className="p-4 text-center">
                <div className="text-3xl mb-2">🥗</div>
                <h3 className={`font-semibold ${themeClasses.text} mb-1`}>Питание</h3>
                <p className={`text-xs ${themeClasses.textMuted}`}>Приемы пищи</p>
                <div className={`text-lg font-bold ${themeClasses.text} mt-2`}>{loggedMeals.length}</div>
              </CardContent>
            </Card>

            <Card
              className={`${themeClasses.cardBg} ${themeClasses.border} cursor-pointer hover:shadow-lg transition-all duration-300 hover:scale-105`}
              onClick={() => handlePageChange("progress")}
            >
              <CardContent className="p-4 text-center">
                <div className="text-3xl mb-2">📈</div>
                <h3 className={`font-semibold ${themeClasses.text} mb-1`}>Прогресс</h3>
                <p className={`text-xs ${themeClasses.textMuted}`}>Статистика</p>
                <div className={`text-lg font-bold ${themeClasses.text} mt-2`}>
                  {userStats.completedWorkouts}/{userStats.weeklyGoal}
                </div>
              </CardContent>
            </Card>

            <Card
              className={`${themeClasses.cardBg} ${themeClasses.border} cursor-pointer hover:shadow-lg transition-all duration-300 hover:scale-105`}
              onClick={() => handlePageChange("challenges")}
            >
              <CardContent className="p-4 text-center">
                <div className="text-3xl mb-2">🏆</div>
                <h3 className={`font-semibold ${themeClasses.text} mb-1`}>Вызовы</h3>
                <p className={`text-xs ${themeClasses.textMuted}`}>Достижения</p>
                <div className={`text-lg font-bold ${themeClasses.text} mt-2`}>3</div>
              </CardContent>
            </Card>
          </div>

          <div className="mb-24">
            <Button
              onClick={() => handlePageChange("exercises")}
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white py-6 text-lg font-semibold rounded-xl transition-all duration-300 hover:scale-105 shadow-lg"
            >
              Начать путь к здоровью
            </Button>
          </div>
        </div>

        <footer className={`${themeClasses.cardBg} ${themeClasses.border} border-t mt-8`}>
          <div className="max-w-md mx-auto px-4 py-6 pb-24">
            <div className={`flex justify-between items-center text-xs ${themeClasses.textMuted}`}>
              <span>Sevgi bilan qilingan❤</span>
              <span className="font-semibold">Hackatoon</span>
            </div>
          </div>
        </footer>
      </div>
    )
  }

  const RegisterPage = () => {
    const [formData, setFormData] = useState<FormData>({
      name: "",
      email: "",
      password: "",
      height: "",
      weight: "",
      gender: "",
    })

    const [error, setError] = useState("")

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      setFormData({ ...formData, [e.target.name]: e.target.value })
    }

    const handleGenderSelect = (gender: string) => {
      setFormData({ ...formData, gender })
    }

    const handleSubmit = () => {
      if (
        !formData.name ||
        !formData.email ||
        !formData.password ||
        !formData.height ||
        !formData.weight ||
        !formData.gender
      ) {
        setError("Пожалуйста, заполните все поля")
        return
      }

      if (formData.password.length < 8) {
        setError("Пароль должен быть минимум 8 символов")
        return
      }

      const users = JSON.parse(localStorage.getItem("users") || "[]")
      if (users.find((u: FormData) => u.email === formData.email)) {
        setError("Пользователь с этим email уже зарегистрирован")
        return
      }

      users.push(formData)
      localStorage.setItem("users", JSON.stringify(users))

      localStorage.setItem("isRegistered", "true")
      setIsRegistered(true)

      // Initialize user stats at zero
      const initialStats: UserStats = {
        totalWorkouts: 0,
        totalCalories: 0,
        currentWeight: 0,
        targetWeight: 0,
        weeklyGoal: 0,
        completedWorkouts: 0,
      }
      setUserStats(initialStats)
      localStorage.setItem("userStats", JSON.stringify(initialStats))

      setError("")
      setFormData({
        name: "",
        email: "",
        password: "",
        height: "",
        weight: "",
        gender: "",
      })

      handlePageChange("home")
    }

    return (
      <div className={`min-h-screen ${themeClasses.background}`}>
        <div
          className={`max-w-md mx-auto px-4 py-4 ${themeClasses.headerBg} backdrop-blur-sm border-b ${themeClasses.border}`}
        >
          <button
            onClick={() => handlePageChange("home")}
            className={`flex items-center transition-colors ${isDarkMode ? "text-blue-300 hover:text-blue-400" : "text-purple-600 hover:text-purple-800"}`}
          >
            <span className="text-xl mr-2">←</span>
            <span className="font-medium">На главную</span>
          </button>
        </div>

        <div className="max-w-md mx-auto px-4 py-6">
          <Card className={`${themeClasses.cardBg} ${themeClasses.border} shadow-lg`}>
            <CardHeader>
              <CardTitle className={`text-center ${themeClasses.text}`}>Создать аккаунт</CardTitle>
              <CardDescription className={`text-center ${themeClasses.textSecondary}`}>
                Заполните данные для персонализации
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {error && <div className="text-red-500 text-sm text-center">{error}</div>}

              <div>
                <Label htmlFor="name" className={`block text-sm font-medium ${themeClasses.textSecondary} mb-2`}>
                  Имя
                </Label>
                <Input
                  id="name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className={`focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 ${isDarkMode ? "bg-gray-700 border-gray-600 text-white" : ""}`}
                  placeholder="Введите ваше имя"
                />
              </div>

              <div>
                <Label htmlFor="email" className={`block text-sm font-medium ${themeClasses.textSecondary} mb-2`}>
                  Email
                </Label>
                <Input
                  id="email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={`focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 ${isDarkMode ? "bg-gray-700 border-gray-600 text-white" : ""}`}
                  placeholder="example@email.com"
                />
              </div>

              <div>
                <Label htmlFor="password" className={`block text-sm font-medium ${themeClasses.textSecondary} mb-2`}>
                  Пароль
                </Label>
                <Input
                  id="password"
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  className={`focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 ${isDarkMode ? "bg-gray-700 border-gray-600 text-white" : ""}`}
                  placeholder="Минимум 8 символов"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="height" className={`block text-sm font-medium ${themeClasses.textSecondary} mb-2`}>
                    Рост (см)
                  </Label>
                  <Input
                    id="height"
                    type="number"
                    name="height"
                    value={formData.height}
                    onChange={handleChange}
                    className={`focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 ${isDarkMode ? "bg-gray-700 border-gray-600 text-white" : ""}`}
                    placeholder="170"
                  />
                </div>
                <div>
                  <Label htmlFor="weight" className={`block text-sm font-medium ${themeClasses.textSecondary} mb-2`}>
                    Вес (кг)
                  </Label>
                  <Input
                    id="weight"
                    type="number"
                    name="weight"
                    value={formData.weight}
                    onChange={handleChange}
                    className={`focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 ${isDarkMode ? "bg-gray-700 border-gray-600 text-white" : ""}`}
                    placeholder="70"
                  />
                </div>
              </div>

              <div>
                <Label className={`block text-sm font-medium ${themeClasses.textSecondary} mb-2`}>Пол</Label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => handleGenderSelect("Мужской")}
                    className={`py-3 px-4 border rounded-lg transition-all duration-300 ${formData.gender === "Мужской"
                      ? "bg-blue-200 border-blue-400"
                      : `${themeClasses.border} ${isDarkMode ? "hover:bg-gray-700" : "hover:bg-blue-50 hover:border-blue-300"}`
                      }`}
                  >
                    Мужской
                  </button>
                  <button
                    type="button"
                    onClick={() => handleGenderSelect("Женский")}
                    className={`py-3 px-4 border rounded-lg transition-all duration-300 ${formData.gender === "Женский"
                      ? "bg-blue-200 border-blue-400"
                      : `${themeClasses.border} ${isDarkMode ? "hover:bg-gray-700" : "hover:bg-blue-50 hover:border-blue-300"}`
                      }`}
                  >
                    Женский
                  </button>
                </div>
              </div>

              <Button
                onClick={handleSubmit}
                disabled={isRegistered}
                className={`w-full py-6 text-lg font-semibold rounded-xl mt-6 transition-all duration-300 shadow-lg ${isRegistered
                  ? "bg-gray-400 cursor-not-allowed"
                  : `bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 hover:scale-105 ${isDarkMode ? "" : "shadow-lg"}`
                  } text-white`}
              >
                {isRegistered ? "Уже зарегистрирован" : "Зарегистрироваться"}
              </Button>
            </CardContent>
          </Card>
        </div>

        <footer className={`${themeClasses.cardBg} ${themeClasses.border} border-t mt-8`}>
          <div className="max-w-md mx-auto px-4 py-6 pb-20">
            <div className={`flex justify-between items-center text-xs ${themeClasses.textMuted}`}>
              <span>Sevgi bilan qilingan❤</span>
              <span className="font-semibold">Hackatoon</span>
            </div>
          </div>
        </footer>
      </div>
    )
  }

  const CaloriesPage = () => (
    <div className={`min-h-screen ${themeClasses.background} pb-20`}>
      <header className={`${themeClasses.headerBg} backdrop-blur-sm border-b ${themeClasses.border} sticky top-0 z-20`}>
        <div className="max-w-md mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <h1 className={`text-xl font-bold ${themeClasses.text}`}>Калории</h1>
            <button
              onClick={toggleTheme}
              className={`w-8 h-8 ${isDarkMode ? "bg-gray-700" : "bg-slate-100"} rounded-full flex items-center justify-center transition-colors`}
            >
              <span className="text-xs">{isDarkMode ? "☀️" : "🌙"}</span>
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-md mx-auto px-4 py-6">
        <Card className={`${themeClasses.cardBg} ${themeClasses.border} mb-6 shadow-lg`}>
          <CardHeader className="pb-3">
            <CardTitle className={`text-lg ${themeClasses.text} flex items-center justify-between`}>
              <span>Сегодня</span>
              <span className="text-2xl">🔥</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="text-center">
                <div className={`text-3xl font-bold ${themeClasses.text}`}>{userStats.totalCalories}</div>
                <div className={`text-sm ${themeClasses.textMuted}`}>из 2000 ккал</div>
                <Progress value={(userStats.totalCalories / 2000) * 100} className="mt-2" />
              </div>

              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className={`text-lg font-semibold ${themeClasses.text}`}>
                    {loggedMeals.reduce((sum, meal) => sum + meal.meal.protein * meal.quantity, 0).toFixed(0)}г
                  </div>
                  <div className={`text-xs ${themeClasses.textMuted}`}>Белки</div>
                </div>
                <div>
                  <div className={`text-lg font-semibold ${themeClasses.text}`}>
                    {loggedMeals.reduce((sum, meal) => sum + meal.meal.carbs * meal.quantity, 0).toFixed(0)}г
                  </div>
                  <div className={`text-xs ${themeClasses.textMuted}`}>Углеводы</div>
                </div>
                <div>
                  <div className={`text-lg font-semibold ${themeClasses.text}`}>
                    {loggedMeals.reduce((sum, meal) => sum + meal.meal.fat * meal.quantity, 0).toFixed(0)}г
                  </div>
                  <div className={`text-xs ${themeClasses.textMuted}`}>Жиры</div>
                </div>
              </div>

              {loggedMeals.length > 0 && (
                <div className="mt-4">
                  <h4 className={`text-sm font-medium ${themeClasses.text} mb-2`}>Последние приемы пищи:</h4>
                  <div className="space-y-2">
                    {loggedMeals.slice(-3).map((loggedMeal, index) => (
                      <div
                        key={index}
                        className={`flex justify-between items-center text-sm p-2 ${isDarkMode ? "bg-gray-700" : "bg-slate-50"} rounded`}
                      >
                        <span className={themeClasses.textSecondary}>{loggedMeal.meal.name}</span>
                        <span className={themeClasses.text}>
                          {(loggedMeal.meal.calories * loggedMeal.quantity).toFixed(0)} ккал
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        <Card className={`${themeClasses.cardBg} ${themeClasses.border} mb-6 shadow-lg`}>
          <CardHeader>
            <CardTitle className={`text-lg ${themeClasses.text}`}>Добавить блюдо</CardTitle>
          </CardHeader>
          <CardContent>
            <div
              className={`border-2 border-dashed rounded-lg p-8 text-center hover:border-opacity-70 transition-colors duration-300 ${isDarkMode ? "border-gray-600 hover:border-gray-500" : "border-orange-300 hover:border-orange-400"}`}
            >
              <div className="text-4xl mb-4">📝</div>
              <p className={`${themeClasses.textSecondary} mb-4`}>Добавьте блюдо вручную</p>
              <Button
                className={`text-white transition-all duration-300 hover:scale-105 ${isDarkMode ? "bg-gradient-to-r from-blue-600 to-purple-600" : "bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600"}`}
              >
                Добавить блюдо
              </Button>
            </div>

            <div className="mt-4">
              <p className={`text-sm font-medium ${themeClasses.text} mb-2`}>Быстрое добавление:</p>
              <div className="flex flex-wrap gap-2">
                {["Завтрак", "Обед", "Ужин", "Перекус", "Вода"].map((item, index) => (
                  <button
                    key={index}
                    className={`px-3 py-1 rounded-full text-sm transition-all duration-300 hover:scale-105 ${isDarkMode ? "bg-gray-700 hover:bg-gray-600" : "bg-orange-100 text-orange-700 hover:bg-orange-200"}`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className={`${themeClasses.cardBg} ${themeClasses.border} shadow-lg`}>
          <CardHeader>
            <CardTitle className={`text-lg ${themeClasses.text}`}>Недавние блюда</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[
                { name: "Овсянка с ягодами", calories: 320, time: "08:30", icon: "🥣" },
                { name: "Куриная грудка с овощами", calories: 450, time: "13:15", icon: "🍗" },
                { name: "Греческий салат", calories: 280, time: "19:00", icon: "🥗" },
                { name: "Протеиновый коктейль", calories: 180, time: "21:30", icon: "🥤" },
              ].map((meal, index) => (
                <div
                  key={index}
                  className={`flex justify-between items-center text-sm p-3 ${isDarkMode ? "bg-gray-700" : "bg-slate-50"} rounded-lg transition-all duration-300 hover:shadow-md`}
                >
                  <div className="flex items-center space-x-3">
                    <span className="text-2xl">{meal.icon}</span>
                    <div>
                      <div className={`font-medium ${themeClasses.text}`}>{meal.name}</div>
                      <div className={`text-sm ${themeClasses.textMuted}`}>{meal.time}</div>
                    </div>
                  </div>
                  <div className={`font-semibold ${isDarkMode ? "text-orange-400" : "text-orange-600"}`}>
                    {meal.calories} ккал
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <footer className={`${themeClasses.cardBg} ${themeClasses.border} border-t mt-8`}>
        <div className="max-w-md mx-auto px-4 py-6 pb-24">
          <div className={`flex justify-between items-center text-xs ${themeClasses.textMuted}`}>
            <span>Sevgi bilan qilingan❤</span>
            <span className="font-semibold">Hackatoon</span>
          </div>
        </div>
      </footer>
    </div>
  )

  const ExercisesPage = () => {
    const [selectedExercise, setSelectedExercise] = useState<string | null>(null);

    const exerciseData: Record<
      string,
      { warmup: string; exercises: string[]; cooldown: string; tips: string[] }
    > = {
      Отжимания: {
        warmup: "5 минут легкой разминки",
        exercises: [
          "1 подход: 10 отжиманий",
          "Отдых 60 секунд",
          "2 подход: 12 отжиманий",
          "Отдых 60 секунд",
          "3 подход: 15 отжиманий",
        ],
        cooldown: "3 минуты растяжки грудных мышц",
        tips: ["Держите тело прямо", "Опускайтесь медленно", "Полностью выпрямляйте руки"],
      },
      Приседания: {
        warmup: "5 минут разминки ног",
        exercises: [
          "1 подход: 15 приседаний",
          "Отдых 45 секунд",
          "2 подход: 18 приседаний",
          "Отдых 45 секунд",
          "3 подход: 20 приседаний",
        ],
        cooldown: "5 минут растяжки ног",
        tips: ["Колени не выходят за носки", "Спина прямая", "Опускайтесь до параллели с полом"],
      },
      Планка: {
        warmup: "3 минуты разминки корпуса",
        exercises: [
          "1 подход: планка 45 секунд",
          "Отдых 30 секунд",
          "2 подход: планка 50 секунд",
          "Отдых 30 секунд",
          "3 подход: планка 60 секунд",
        ],
        cooldown: "3 минуты растяжки спины",
        tips: ["Тело - прямая линия", "Напрягайте пресс", "Дышите равномерно"],
      },
      Подтягивания: {
        warmup: "5 минут разминки плеч и спины",
        exercises: [
          "1 подход: 5 подтягиваний",
          "Отдых 90 секунд",
          "2 подход: 6 подтягиваний",
          "Отдых 90 секунд",
          "3 подход: 8 подтягиваний",
        ],
        cooldown: "5 минут растяжки спины и рук",
        tips: ["Полный хват перекладины", "Подтягивайтесь до подбородка", "Контролируйте опускание"],
      },
    };

    const startExercise = (exerciseName: string) => {
      setSelectedExercise(exerciseName);
    };

    const currentExercise = selectedExercise ? exerciseData[selectedExercise] : null;

    return (
      <div className="min-h-screen pb-20 bg-gray-50">
        {/* Header */}
        <header className="sticky top-0 z-20 border-b bg-white">
          <div className="max-w-md mx-auto px-4 py-4 flex items-center justify-between">
            <h1 className="text-xl font-bold">Упражнения</h1>
          </div>
        </header>

        <div className="max-w-md mx-auto px-4 py-6">
          {/* Muscle Groups */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            {[
              { name: "Грудь", icon: "💪", gradient: "from-red-400 to-red-600" },
              { name: "Спина", icon: "🏋️", gradient: "from-blue-400 to-blue-600" },
              { name: "Ноги", icon: "🦵", gradient: "from-green-400 to-green-600" },
              { name: "Руки", icon: "💪", gradient: "from-purple-400 to-purple-600" },
            ].map((group, index) => (
              <Card
                key={index}
                className={`text-white border-0 hover:shadow-lg transition-all duration-300 hover:scale-105 cursor-pointer bg-gradient-to-r ${group.gradient}`}
              >
                <CardContent className="p-4 text-center">
                  <div className="text-2xl mb-2">{group.icon}</div>
                  <div className="font-semibold">{group.name}</div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Popular Exercises */}
          <Card className="shadow-lg border mb-6">
            <CardHeader>
              <CardTitle className="text-lg">Популярные упражнения</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {Object.keys(exerciseData).map((exerciseName, index) => (
                  <div
                    key={index}
                    className="border rounded-lg p-4 transition-all duration-300 hover:shadow-md"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-semibold">{exerciseName}</h3>
                      <span className="text-sm px-2 py-1 rounded bg-yellow-100 text-yellow-700">Средний</span>
                    </div>
                    <Button
                      onClick={() => startExercise(exerciseName)}
                      className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white transition-all duration-300 hover:scale-105 shadow-lg"
                    >
                      Начать тренировку
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Selected Exercise Details */}
          {currentExercise && (
            <Card className="shadow-lg border mt-6">
              <CardHeader>
                <CardTitle className="text-lg">{selectedExercise}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="mb-2"><strong>Разминка:</strong> {currentExercise.warmup}</p>
                <ul className="list-disc ml-5 mb-2">
                  {currentExercise.exercises.map((ex, idx) => (
                    <li key={idx}>{ex}</li>
                  ))}
                </ul>
                <p className="mb-2"><strong>Заминка:</strong> {currentExercise.cooldown}</p>
                <ul className="list-disc ml-5">
                  {currentExercise.tips.map((tip, idx) => (
                    <li key={idx}>{tip}</li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Footer */}
        <footer className="border-t mt-8 bg-white">
          <div className="max-w-md mx-auto px-4 py-6 pb-24 text-xs flex justify-between">
            <span>Sevgi bilan qilingan❤</span>
            <span className="font-semibold">Hackatoon</span>
          </div>
        </footer>
      </div>
    );
  };

  const MealsPage = () => {
    const filteredRecipes =
      selectedCategory === "Все" ? recipes : recipes.filter((recipe) => recipe.category === selectedCategory)

    return (
      <div className={`min-h-screen ${themeClasses.background} pb-20`}>
        <header
          className={`${themeClasses.headerBg} backdrop-blur-sm border-b ${themeClasses.border} sticky top-0 z-20`}
        >
          <div className="max-w-md mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <h1 className={`text-xl font-bold ${themeClasses.text}`}>Питание</h1>
              <button
                onClick={toggleTheme}
                className={`w-8 h-8 ${isDarkMode ? "bg-gray-700" : "bg-slate-100"} rounded-full flex items-center justify-center transition-colors`}
              >
                <span className="text-xs">{isDarkMode ? "☀️" : "🌙"}</span>
              </button>
            </div>
          </div>
        </header>

        <div className="max-w-md mx-auto px-4 py-6">
          {selectedRecipe ? (
            <div className="space-y-6">
              <button
                onClick={() => setSelectedRecipe(null)}
                className={`flex items-center transition-colors ${isDarkMode ? "text-green-300 hover:text-green-400" : "text-green-600 hover:text-green-800"}`}
              >
                <span className="text-xl mr-2">←</span>
                <span className="font-medium">Назад к рецептам</span>
              </button>

              <Card className={`${themeClasses.cardBg} ${themeClasses.border} shadow-xl`}>
                <CardContent className="p-6">
                  <img
                    src={selectedRecipe.image || "/placeholder.svg"}
                    alt={selectedRecipe.name}
                    className="w-full h-48 rounded-lg object-cover mb-4"
                  />
                  <h2 className={`text-2xl font-bold ${themeClasses.text} mb-2`}>{selectedRecipe.name}</h2>
                  <div className="flex justify-between items-center mb-4">
                    <div className={`text-lg font-bold ${isDarkMode ? "text-green-400" : "text-green-700"}`}>
                      {selectedRecipe.calories} ккал
                    </div>
                    <div className={`text-sm ${themeClasses.textMuted}`}>⏱️ {selectedRecipe.cookTime}</div>
                  </div>

                  <div
                    className={`grid grid-cols-3 gap-4 mb-6 p-4 rounded-lg ${isDarkMode ? "bg-gray-700" : "bg-green-50"}`}
                  >
                    <div className="text-center">
                      <div className={`font-semibold ${isDarkMode ? "text-green-400" : "text-green-700"}`}>
                        {selectedRecipe.protein}г
                      </div>
                      <div className={`text-xs ${themeClasses.textMuted}`}>Белки</div>
                    </div>
                    <div className="text-center">
                      <div className={`font-semibold ${isDarkMode ? "text-green-400" : "text-green-700"}`}>
                        {selectedRecipe.fat}г
                      </div>
                      <div className={`text-xs ${themeClasses.textMuted}`}>Жиры</div>
                    </div>
                    <div className="text-center">
                      <div className={`font-semibold ${isDarkMode ? "text-green-400" : "text-green-700"}`}>
                        {selectedRecipe.carbs}г
                      </div>
                      <div className={`text-xs ${themeClasses.textMuted}`}>Углеводы</div>
                    </div>
                  </div>

                  <div className="mb-6">
                    <h3 className={`text-lg font-semibold ${themeClasses.text} mb-3`}>Ингредиенты:</h3>
                    <ul className="space-y-2">
                      {selectedRecipe.ingredients.map((ingredient, index) => (
                        <li key={index} className={`flex items-center ${themeClasses.textSecondary}`}>
                          <span
                            className={`w-2 h-2 rounded-full mr-3 ${isDarkMode ? "bg-green-400" : "bg-green-500"}`}
                          ></span>
                          {ingredient}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mb-6">
                    <h3 className={`text-lg font-semibold ${themeClasses.text} mb-3`}>Приготовление:</h3>
                    <ol className="space-y-3">
                      {selectedRecipe.instructions.map((step, index) => (
                        <li key={index} className={`flex ${themeClasses.textSecondary}`}>
                          <span
                            className={`flex-shrink-0 w-6 h-6 ${isDarkMode ? "bg-green-400" : "bg-green-500"} text-white rounded-full flex items-center justify-center text-sm font-semibold mr-3 mt-0.5`}
                          >
                            {index + 1}
                          </span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>

                  <Button
                    className={`w-full text-white transition-all duration-300 hover:scale-105 ${isDarkMode ? "bg-gradient-to-r from-blue-600 to-purple-600 shadow-lg" : "bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 shadow-lg"}`}
                    onClick={() => {
                      logMeal(selectedRecipe)
                      setSelectedRecipe(null)
                    }}
                  >
                    Добавить в дневник питания
                  </Button>
                </CardContent>
              </Card>
            </div>
          ) : (
            <>
              <div className="flex flex-wrap gap-2 mb-6">
                {["Все", "Завтрак", "Обед", "Ужин", "Перекус"].map((category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 hover:scale-105 ${selectedCategory === category
                      ? `text-white ${isDarkMode ? "bg-green-500" : "bg-green-500"}`
                      : `${themeClasses.textSecondary} ${isDarkMode ? "bg-gray-700 hover:bg-gray-600" : "bg-white/80 hover:bg-green-50"}`
                      }`}
                  >
                    {category}
                  </button>
                ))}
              </div>

              <div className="space-y-4">
                {filteredRecipes.map((meal, index) => (
                  <Card
                    key={index}
                    className={`${themeClasses.cardBg} ${themeClasses.border} shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 cursor-pointer`}
                    onClick={() => setSelectedRecipe(meal)}
                  >
                    <CardContent className="p-4">
                      <div className="flex space-x-4">
                        <img
                          src={meal.image || "/placeholder.svg"}
                          alt={meal.name}
                          className="w-20 h-20 rounded-lg object-cover"
                        />
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-1">
                            <h3 className={`font-semibold ${themeClasses.text}`}>{meal.name}</h3>
                            <span
                              className={`text-xs rounded-full px-2 py-1 ${isDarkMode ? "bg-green-700 text-green-300" : "bg-green-100 text-green-700"}`}
                            >
                              {meal.category}
                            </span>
                          </div>
                          <div className={`text-sm ${isDarkMode ? "text-green-400" : "text-green-600"} mb-2`}>
                            {meal.cookTime}
                          </div>
                          <div className={`text-lg font-bold ${isDarkMode ? "text-green-400" : "text-green-700"} mb-2`}>
                            {meal.calories} ккал
                          </div>
                          <div className={`flex space-x-4 text-xs ${themeClasses.textMuted}`}>
                            <span>Б: {meal.protein}г</span>
                            <span>Ж: {meal.fat}г</span>
                            <span>У: {meal.carbs}г</span>
                          </div>
                        </div>
                        <div className={`flex items-center ${isDarkMode ? "text-green-400" : "text-green-500"}`}>
                          <span className="text-lg">→</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </>
          )}
        </div>

        <footer className={`${themeClasses.cardBg} ${themeClasses.border} border-t mt-8`}>
          <div className="max-w-md mx-auto px-4 py-6 pb-20">
            <div className={`flex justify-between items-center text-xs ${themeClasses.textMuted}`}>
              <span>Sevgi bilan qilingan❤</span>
              <span className="font-semibold">Hackatoon</span>
            </div>
          </div>
        </footer>
      </div>
    )
  }

  const ProgressPage = () => (
    <div className={`min-h-screen ${themeClasses.background} pb-20`}>
      <header className={`${themeClasses.headerBg} backdrop-blur-sm border-b ${themeClasses.border} sticky top-0 z-20`}>
        <div className="max-w-md mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <h1 className={`text-xl font-bold ${themeClasses.text}`}>Прогресс</h1>
            <button
              onClick={toggleTheme}
              className={`w-8 h-8 ${isDarkMode ? "bg-gray-700" : "bg-slate-100"} rounded-full flex items-center justify-center transition-colors`}
            >
              <span className="text-xs">{isDarkMode ? "☀️" : "🌙"}</span>
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-md mx-auto px-4 py-6">
        <Card className={`${themeClasses.cardBg} ${themeClasses.border} mb-6 shadow-lg`}>
          <CardHeader>
            <CardTitle className={`text-lg ${themeClasses.text}`}>Ваша статистика</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center">
                <div className={`text-2xl font-bold ${isDarkMode ? "text-purple-400" : "text-purple-600"}`}>
                  {userStats.totalWorkouts}
                </div>
                <div className={`text-sm ${themeClasses.textMuted}`}>тренировок</div>
              </div>
              <div className="text-center">
                <div className={`text-2xl font-bold ${isDarkMode ? "text-green-400" : "text-green-600"}`}>
                  {userStats.totalCalories}
                </div>
                <div className={`text-sm ${themeClasses.textMuted}`}>ккал сожжено</div>
              </div>
              <div className="text-center">
                <div className={`text-2xl font-bold ${isDarkMode ? "text-blue-400" : "text-blue-600"}`}>
                  {userStats.completedWorkouts}
                </div>
                <div className={`text-sm ${themeClasses.textMuted}`}>мин тренировок</div>
              </div>
              <div className="text-center">
                <div className={`text-2xl font-bold ${isDarkMode ? "text-orange-400" : "text-orange-600"}`}>
                  {userStats.currentWeight}
                </div>
                <div className={`text-sm ${themeClasses.textMuted}`}>Текущий вес</div>
              </div>
              <div className="text-center col-span-2">
                <div className={`text-2xl font-bold ${isDarkMode ? "text-pink-400" : "text-pink-600"}`}>
                  {userStats.targetWeight}
                </div>
                <div className={`text-sm ${themeClasses.textMuted}`}>Целевой вес</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className={`${themeClasses.cardBg} ${themeClasses.border} shadow-lg`}>
          <CardHeader>
            <CardTitle className={`text-lg ${themeClasses.text}`}>Достижения</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[
                {
                  title: "Первая тренировка",
                  desc: "Завершили первую тренировку",
                  icon: "🎯",
                  unlocked: userStats.totalWorkouts >= 1,
                },
                {
                  title: "Активный старт",
                  desc: "Выполнили 5 тренировок",
                  icon: "👟",
                  unlocked: userStats.totalWorkouts >= 5,
                },
                {
                  title: "Сжигатель калорий",
                  desc: "Сожгли 1000 калорий",
                  icon: "🔥",
                  unlocked: userStats.totalCalories >= 1000,
                },
                {
                  title: "Марафонец",
                  desc: "Тренировались 10 часов",
                  icon: "🏃",
                  unlocked: userStats.completedWorkouts >= 600, // Assuming completedWorkouts stores minutes
                },
              ].map((achievement, index) => (
                <div
                  key={index}
                  className={`flex items-center space-x-3 p-3 rounded-lg transition-all duration-300 hover:scale-105 ${achievement.unlocked
                    ? `${themeClasses.border} ${isDarkMode ? "bg-gray-700" : "bg-purple-50"}`
                    : `${themeClasses.border} ${isDarkMode ? "bg-gray-800 opacity-60" : "bg-slate-50 opacity-60"}`
                    }`}
                >
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center ${isDarkMode ? "bg-purple-700" : "bg-purple-100"}`}
                  >
                    <span className="text-lg">{achievement.icon}</span>
                  </div>
                  <div>
                    <div className={`font-medium ${themeClasses.text}`}>{achievement.title}</div>
                    <div className={`text-sm ${themeClasses.textMuted}`}>{achievement.desc}</div>
                  </div>
                  {achievement.unlocked && (
                    <div className={`ml-auto ${isDarkMode ? "text-purple-400" : "text-purple-600"}`}>✓</div>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <footer className={`${themeClasses.cardBg} ${themeClasses.border} border-t mt-8`}>
        <div className="max-w-md mx-auto px-4 py-6 pb-20">
          <div className={`flex justify-between items-center text-xs ${themeClasses.textMuted}`}>
            <span>Sevgi bilan qilingan❤</span>
            <span className="font-semibold">Hackatoon</span>
          </div>
        </div>
      </footer>
    </div>
  )

  const ChallengesPage = () => (
    <div className={`min-h-screen ${themeClasses.background} pb-20`}>
      <header className={`${themeClasses.headerBg} backdrop-blur-sm border-b ${themeClasses.border} sticky top-0 z-20`}>
        <div className="max-w-md mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <h1 className={`text-xl font-bold ${themeClasses.text}`}>Вызовы</h1>
            <button
              onClick={toggleTheme}
              className={`w-8 h-8 ${isDarkMode ? "bg-gray-700" : "bg-slate-100"} rounded-full flex items-center justify-center transition-colors`}
            >
              <span className="text-xs">{isDarkMode ? "☀️" : "🌙"}</span>
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-md mx-auto px-4 py-6">
        <Card
          className={`text-white mb-6 shadow-lg ${isDarkMode ? "bg-gradient-to-r from-gray-700 to-gray-800" : "bg-gradient-to-r from-pink-500 to-rose-500"}`}
        >
          <CardHeader>
            <CardTitle className="text-white">Активный вызов</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center">
              <div className="text-3xl mb-2">🔥</div>
              <h3 className={`text-xl font-bold mb-2 ${themeClasses.text}`}>
                {selectedChallenge || "30-дневный челлендж"}
              </h3>
              <p className={`mb-4 ${isDarkMode ? "text-gray-300" : "text-pink-100"}`}>
                Тренируйтесь каждый день в течение месяца
              </p>
              <div className={`rounded-full h-2 mb-2 ${isDarkMode ? "bg-gray-600" : "bg-white bg-opacity-20"}`}>
                <div
                  className={`h-2 rounded-full transition-all duration-1000 ${isDarkMode ? "bg-gray-400" : "bg-white"}`}
                  style={{ width: "40%" }}
                ></div>
              </div>
              <div className={`text-sm ${themeClasses.textMuted}`}>12 из 30 дней завершено</div>
            </div>
          </CardContent>
        </Card>

        <Card className={`${themeClasses.cardBg} ${themeClasses.border} shadow-lg`}>
          <CardHeader>
            <CardTitle className={`text-lg ${themeClasses.text}`}>Доступные вызовы</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                {
                  title: "Водный баланс",
                  desc: "Выпивайте 8 стаканов воды 7 дней подряд",
                  icon: "💧",
                  reward: "50 очков",
                  difficulty: "Легкий",
                },
                {
                  title: "Утренняя зарядка",
                  desc: "Делайте зарядку каждое утро в течение 2 недель",
                  icon: "🌅",
                  reward: "100 очков",
                  difficulty: "Средний",
                },
                {
                  title: "Без сахара",
                  desc: "Откажитесь от сладкого на 10 дней",
                  icon: "🚫",
                  reward: "150 очков",
                  difficulty: "Сложный",
                },
                {
                  title: "Кардио-марафон",
                  desc: "30 минут кардио каждый день в течение недели",
                  icon: "❤️",
                  reward: "200 очков",
                  difficulty: "Сложный",
                },
              ].map((challenge, index) => (
                <div
                  key={index}
                  className={`border rounded-lg p-4 transition-all duration-300 hover:shadow-md ${themeClasses.border} ${isDarkMode ? "hover:bg-gray-700" : "hover:bg-slate-50"}`}
                >
                  <div className="flex items-start space-x-3">
                    <div className="text-2xl">{challenge.icon}</div>
                    <div className="flex-1">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className={`font-semibold ${themeClasses.text}`}>{challenge.title}</h3>
                        <span
                          className={`text-sm px-2 py-1 rounded ${challenge.difficulty === "Легкий"
                            ? "bg-green-100 text-green-700"
                            : challenge.difficulty === "Средний"
                              ? "bg-yellow-100 text-yellow-700"
                              : "bg-red-100 text-red-700"
                            }`}
                        >
                          {challenge.difficulty}
                        </span>
                      </div>
                      <p className={`text-sm ${themeClasses.textMuted} mb-2`}>{challenge.desc}</p>
                      <div className="flex justify-between items-center">
                        <span className={`text-sm font-medium ${isDarkMode ? "text-pink-400" : "text-pink-600"}`}>
                          {challenge.reward}
                        </span>
                        <Button
                          size="sm"
                          onClick={() => acceptChallenge(challenge.title)}
                          className={`text-white transition-all duration-300 hover:scale-105 ${isDarkMode ? "bg-gradient-to-r from-blue-600 to-purple-600 shadow-lg" : "bg-gradient-to-r from-pink-500 to-rose-500 shadow-lg"}`}
                        >
                          Принять
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <footer className={`${themeClasses.cardBg} ${themeClasses.border} border-t mt-8`}>
        <div className="max-w-md mx-auto px-4 py-6 pb-20">
          <div className={`flex justify-between items-center text-xs ${themeClasses.textMuted}`}>
            <span>Sevgi bilan qilingan❤</span>
            <span className="font-semibold">Hackatoon</span>
          </div>
        </div>
      </footer>
    </div>
  )

  const WorkoutPage = () => {
    const exerciseData: Record<
      string,
      {
        warmup: string
        exercises: string[]
        cooldown: string
        tips: string[]
      }
    > = {
      Отжимания: {
        warmup: "5 минут легкой разминки",
        exercises: [
          "1 подход: 10 отжиманий",
          "Отдых 60 секунд",
          "2 подход: 12 отжиманий",
          "Отдых 60 секунд",
          "3 подход: 15 отжиманий",
        ],
        cooldown: "3 минуты растяжки грудных мышц",
        tips: ["Держите тело прямо", "Опускайтесь медленно", "Полностью выпрямляйте руки"],
      },
      Приседания: {
        warmup: "5 минут разминки ног",
        exercises: [
          "1 подход: 15 приседаний",
          "Отдых 45 секунд",
          "2 подход: 18 приседаний",
          "Отдых 45 секунд",
          "3 подход: 20 приседаний",
        ],
        cooldown: "5 минут растяжки ног",
        tips: ["Колени не выходят за носки", "Спина прямая", "Опускайтесь до параллели с полом"],
      },
      Планка: {
        warmup: "3 минуты разминки корпуса",
        exercises: [
          "1 подход: планка 45 секунд",
          "Отдых 30 секунд",
          "2 подход: планка 50 секунд",
          "Отдых 30 секунд",
          "3 подход: планка 60 секунд",
        ],
        cooldown: "3 минуты растяжки спины",
        tips: ["Тело - прямая линия", "Напрягайте пресс", "Дышите равномерно"],
      },
      Подтягивания: {
        warmup: "5 минут разминки плеч и спины",
        exercises: [
          "1 подход: 5 подтягиваний",
          "Отдых 90 секунд",
          "2 подход: 6 подтягиваний",
          "Отдых 90 секунд",
          "3 подход: 8 подтягиваний",
        ],
        cooldown: "5 минут растяжки спины и рук",
        tips: ["Полный хват перекладины", "Подтягивайтесь до подбородка", "Контролируйте опускание"],
      },
    }

    const currentExercise = selectedExercise ? exerciseData[selectedExercise] : null

    return (
      <div className={`min-h-screen ${themeClasses.background} pb-20`}>
        <header
          className={`${themeClasses.headerBg} backdrop-blur-sm border-b ${themeClasses.border} sticky top-0 z-50`}
        >
          <div className="max-w-md mx-auto px-4 py-4">
            <div className="flex items-center">
              <button
                onClick={() => handlePageChange("exercises")}
                className={`mr-3 transition-colors ${isDarkMode ? "text-purple-300 hover:text-purple-400" : "text-purple-600 hover:text-purple-800"}`}
              >
                ←
              </button>
              <h1 className={`text-xl font-bold ${themeClasses.text}`}>{selectedExercise}</h1>
            </div>
          </div>
        </header>

        <div className="max-w-md mx-auto px-4 py-6">
          {currentExercise && (
            <>
              <Card className={`${themeClasses.cardBg} ${themeClasses.border} mb-6 shadow-lg`}>
                <CardHeader className="pb-3">
                  <CardTitle className={`text-lg ${themeClasses.text} flex items-center`}>
                    <span className="mr-2">🔥</span>
                    Разминка
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className={`${themeClasses.textSecondary}`}>{currentExercise.warmup}</p>
                </CardContent>
              </Card>

              <Card className={`${themeClasses.cardBg} ${themeClasses.border} mb-6 shadow-lg`}>
                <CardHeader>
                  <CardTitle className={`text-lg font-semibold ${themeClasses.text} flex items-center`}>
                    <div
                      className={`w-6 h-6 rounded-full flex items-center justify-center mr-2 ${isDarkMode ? "bg-purple-700" : "bg-purple-100"}`}
                    >
                      <span className="text-sm">💪</span>
                    </div>
                    План тренировки
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {currentExercise.exercises.map((step, index) => (
                      <div
                        key={index}
                        className={`flex items-center space-x-3 p-3 rounded-lg ${isDarkMode ? "bg-gray-700" : "bg-purple-50"}`}
                      >
                        <div
                          className={`w-6 h-6 ${isDarkMode ? "bg-purple-500" : "bg-purple-600"} text-white rounded-full flex items-center justify-center text-sm font-bold`}
                        >
                          {index + 1}
                        </div>
                        <span className={`${themeClasses.textSecondary}`}>{step}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className={`${themeClasses.cardBg} ${themeClasses.border} mb-6 shadow-lg`}>
                <CardHeader>
                  <CardTitle className={`text-lg ${themeClasses.text} flex items-center`}>
                    <span className="mr-2">💡</span>
                    Советы по технике
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {currentExercise.tips.map((tip, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <span className={`${isDarkMode ? "text-blue-400" : "text-blue-600"}`}>•</span>
                        <span className={`${themeClasses.textSecondary}`}>{tip}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className={`${themeClasses.cardBg} ${themeClasses.border} mb-6 shadow-lg`}>
                <CardHeader>
                  <CardTitle className={`text-lg ${themeClasses.text} flex items-center`}>
                    <span className="mr-2">🧘</span>
                    Заминка
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className={`${themeClasses.textSecondary}`}>{currentExercise.cooldown}</p>
                </CardContent>
              </Card>

              <Button
                onClick={() => completeWorkout()}
                className={`w-full py-6 text-lg font-semibold rounded-xl transition-all duration-300 hover:scale-105 ${isDarkMode ? "bg-gradient-to-r from-blue-600 to-purple-600 shadow-lg" : "bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 shadow-lg"} text-white`}
              >
                Завершить тренировку
              </Button>
            </>
          )}
        </div>

        <footer className={`${themeClasses.cardBg} ${themeClasses.border} border-t mt-8`}>
          <div className="max-w-md mx-auto px-4 py-6 pb-20">
            <div className={`flex justify-between items-center text-xs ${themeClasses.textMuted}`}>
              <span>Sevgi bilan qilingan❤</span>
              <span className="font-semibold">Hackatoon</span>
            </div>
          </div>
        </footer>
      </div>
    )
  }

  const BottomNavigation = () => (
    <div
      className={`fixed bottom-0 left-0 right-0 ${themeClasses.navBg} backdrop-blur-sm border-t ${themeClasses.border} z-50`}
    >
      <div className="max-w-md mx-auto px-2">
        <div className="flex justify-around items-center py-2">
          <button
            onClick={() => handlePageChange("home")}
            className={`flex flex-col items-center justify-center p-3 rounded-xl transition-all duration-300 hover:scale-105 min-w-0 flex-1 ${currentPage === "home"
              ? "bg-blue-100 text-blue-600"
              : `${themeClasses.textSecondary} hover:text-blue-600 hover:bg-blue-50`
              }`}
          >
            <span className="text-xl mb-1">🏠</span>
            <span className="text-xs font-medium">Главная</span>
          </button>

          <button
            onClick={() => handlePageChange("exercises")}
            className={`flex flex-col items-center justify-center p-3 rounded-xl transition-all duration-300 hover:scale-105 min-w-0 flex-1 ${currentPage === "exercises"
              ? "bg-purple-100 text-purple-600"
              : `${themeClasses.textSecondary} hover:text-purple-600 hover:bg-purple-50`
              }`}
          >
            <span className="text-xl mb-1">💪</span>
            <span className="text-xs font-medium">Упражнения</span>
          </button>

          <button
            onClick={() => handlePageChange("meals")}
            className={`flex flex-col items-center justify-center p-3 rounded-xl transition-all duration-300 hover:scale-105 min-w-0 flex-1 ${currentPage === "meals"
              ? "bg-green-100 text-green-600"
              : `${themeClasses.textSecondary} hover:text-green-600 hover:bg-green-50`
              }`}
          >
            <span className="text-xl mb-1">🥗</span>
            <span className="text-xs font-medium">Питание</span>
          </button>

          <button
            onClick={() => handlePageChange("progress")}
            className={`flex flex-col items-center justify-center p-3 rounded-xl transition-all duration-300 hover:scale-105 min-w-0 flex-1 ${currentPage === "progress"
              ? "bg-indigo-100 text-indigo-600"
              : `${themeClasses.textSecondary} hover:text-indigo-600 hover:bg-indigo-50`
              }`}
          >
            <span className="text-xl mb-1">📈</span>
            <span className="text-xs font-medium">Прогресс</span>
          </button>

          <button
            onClick={() => handlePageChange("challenges")}
            className={`flex flex-col items-center justify-center p-3 rounded-xl transition-all duration-300 hover:scale-105 min-w-0 flex-1 ${currentPage === "challenges"
              ? "bg-red-100 text-red-600"
              : `${themeClasses.textSecondary} hover:text-red-600 hover:bg-red-50`
              }`}
          >
            <span className="text-xl mb-1">🏆</span>
            <span className="text-xs font-medium">Вызовы</span>
          </button>
        </div>
      </div>
    </div>
  )

  const renderPage = () => {
    if (isLoading) {
      return (
        <div className={`min-h-screen ${themeClasses.background} flex items-center justify-center`}>
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      )
    }

    switch (currentPage) {
      case "home":
        return <Home />
      case "register":
        return <RegisterPage />
      case "exercises":
        return <ExercisesPage />
      case "meals":
        return <MealsPage />
      case "progress":
        return <ProgressPage />
      case "challenges":
        return <ChallengesPage />
      case "workout":
        return <WorkoutPage />
      default:
        return <Home />
    }
  }

  if (!isRegistered) {
    return <RegisterPage />
  }

  return (
    <div className={`min-h-screen ${themeClasses.background}`}>
      {currentPage === "home" && <Home />}
      {currentPage === "exercises" && <ExercisesPage />}
      {currentPage === "meals" && <MealsPage />}
      {currentPage === "progress" && <ProgressPage />}
      {currentPage === "challenges" && <ChallengesPage />}
      <BottomNavigation />
    </div>
  )
}
