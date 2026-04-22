export type ExerciseSection = {
  id: number
  title: string
  description: string
  result: string[]
  snippet?: string
}

const formatNumber = (value: number) =>
  Number.isInteger(value) ? String(value) : value.toFixed(2)

const formatJson = (value: unknown) => JSON.stringify(value, null, 2)

const section1 = (() => {
  interface User {
    id: number
    username: string
    email: string
  }

  const user: User = {
    id: 1,
    username: 'ali_dev',
    email: 'ali@example.com',
  }

  return {
    id: 1,
    title: 'Oddiy Interface',
    description: '`User` interfeysi va unga mos obyekt.',
    result: [formatJson(user)],
  }
})()

const section2 = (() => {
  interface Product {
    name: string
    price: number
    description?: string
  }

  const simpleProduct: Product = {
    name: 'TypeScript Book',
    price: 120000,
  }

  const detailedProduct: Product = {
    name: 'Mechanical Keyboard',
    price: 450000,
    description: 'RGB yoritish va hot-swap tugmalar bilan.',
  }

  return {
    id: 2,
    title: 'Optional maydonlar',
    description: '`Product` interfeysida `description` ixtiyoriy.',
    result: [formatJson(simpleProduct), formatJson(detailedProduct)],
  }
})()

const section3 = (() => {
  interface Config {
    readonly apiKey: string
  }

  type IfEquals<X, Y, TrueResult = true, FalseResult = false> =
    (<T>() => T extends X ? 1 : 2) extends <T>() => T extends Y ? 1 : 2
      ? TrueResult
      : FalseResult

  type IsReadonly<T, K extends keyof T> = IfEquals<
    { [P in K]: T[P] },
    { -readonly [P in K]: T[P] },
    false,
    true
  >

  const config: Config = {
    apiKey: 'secret-key-001',
  }

  const readonlyVerified: IsReadonly<Config, 'apiKey'> = true

  return {
    id: 3,
    title: 'Readonly xususiyati',
    description: '`Config` ichidagi `apiKey` faqat o‘qish uchun belgilandi.',
    snippet: "config.apiKey = 'new-key'",
    result: [
      `Boshlang'ich qiymat: ${config.apiKey}`,
      `Readonly tekshiruvi: ${readonlyVerified ? 'tasdiqlandi' : 'xato'}`,
      "Natija: yuqoridagi qator TypeScript’da compile-time xato beradi.",
    ],
  }
})()

const section4 = (() => {
  interface MathOp {
    (a: number, b: number): number
  }

  const add: MathOp = (a, b) => a + b
  const multiply: MathOp = (a, b) => a * b

  return {
    id: 4,
    title: 'Interface funksiya sifatida',
    description: '`MathOp` ikkita son qabul qilib bitta son qaytaradi.',
    result: [`12 + 8 = ${add(12, 8)}`, `6 × 7 = ${multiply(6, 7)}`],
  }
})()

const section5 = (() => {
  class Car {
    brand: string
    model: string
    year: number

    constructor(brand: string, model: string, year: number) {
      this.brand = brand
      this.model = model
      this.year = year
    }
  }

  const car = new Car('Chevrolet', 'Malibu', 2024)

  return {
    id: 5,
    title: 'Class va constructor',
    description: '`Car` klassi `brand`, `model`, `year` bilan yaratildi.',
    result: [formatJson(car)],
  }
})()

const section6 = (() => {
  class Circle {
    radius: number

    constructor(radius: number) {
      this.radius = radius
    }

    getArea() {
      return Math.PI * this.radius ** 2
    }
  }

  const circle = new Circle(5)

  return {
    id: 6,
    title: 'Klassda metodlar',
    description: '`Circle.getArea()` formulasi: S = πr².',
    result: [
      `Radius: ${circle.radius}`,
      `Yuza: ${formatNumber(circle.getArea())}`,
    ],
  }
})()

const section7 = (() => {
  class Employee {
    public name: string
    private salary: number
    protected department: string

    constructor(name: string, salary: number, department: string) {
      this.name = name
      this.salary = salary
      this.department = department
    }

    showSalary() {
      return `${this.name} maoshi: ${this.salary}`
    }
  }

  class TeamLead extends Employee {
    getDepartment() {
      return this.department
    }
  }

  const employee = new TeamLead('Madina', 9500000, 'Engineering')

  return {
    id: 7,
    title: 'Access modifiers',
    description: '`name` public, `salary` private, `department` protected.',
    result: [employee.showSalary(), `Bo'lim: ${employee.getDepartment()}`],
  }
})()

const section8 = (() => {
  interface IShape {
    draw(): string
  }

  class Square implements IShape {
    side: number

    constructor(side: number) {
      this.side = side
    }

    draw() {
      return `Kvadrat chizildi. Tomoni: ${this.side}`
    }
  }

  const square = new Square(4)

  return {
    id: 8,
    title: 'Interface va class',
    description: '`Square` klassi `IShape` ni implements qildi.',
    result: [square.draw()],
  }
})()

const section9 = (() => {
  class Animal {
    move() {
      return 'Hayvon harakatlandi.'
    }
  }

  class Dog extends Animal {
    bark() {
      return 'Vov-vov!'
    }
  }

  const dog = new Dog()

  return {
    id: 9,
    title: 'Merosxo‘rlik',
    description: '`Dog` klassi `Animal` dan meros oldi.',
    result: [dog.move(), dog.bark()],
  }
})()

const section10 = (() => {
  class Person {
    name: string

    constructor(name: string) {
      this.name = name
    }
  }

  class Student extends Person {
    studentId: string

    constructor(name: string, studentId: string) {
      super(name)
      this.studentId = studentId
    }
  }

  const student = new Student('Aziza', 'ST-2026-01')

  return {
    id: 10,
    title: 'super() kalit so‘zi',
    description: '`Student` klassi `Person` dan meros olib `super()` ishlatdi.',
    result: [formatJson(student)],
  }
})()

const section11 = (() => {
  class Temperature {
    celsius: number

    constructor(celsius: number) {
      this.celsius = celsius
    }

    get fahrenheit() {
      return (this.celsius * 9) / 5 + 32
    }

    set fahrenheit(value: number) {
      this.celsius = ((value - 32) * 5) / 9
    }
  }

  const temperature = new Temperature(25)
  const before = temperature.fahrenheit
  temperature.fahrenheit = 95

  return {
    id: 11,
    title: 'Getter va setter',
    description: '`fahrenheit` getter/setter orqali konvertatsiya qilindi.',
    result: [
      `25°C = ${formatNumber(before)}°F`,
      `95°F = ${formatNumber(temperature.celsius)}°C`,
    ],
  }
})()

const section12 = (() => {
  abstract class Vehicle {
    abstract startEngine(): string
  }

  class Bike extends Vehicle {
    startEngine() {
      return 'Bike engine ishga tushdi.'
    }
  }

  class Bus extends Vehicle {
    startEngine() {
      return 'Bus engine ishga tushdi.'
    }
  }

  return {
    id: 12,
    title: 'Abstrakt klasslar',
    description: '`Vehicle` abstrakt klassidan `Bike` va `Bus` yaratildi.',
    result: [new Bike().startEngine(), new Bus().startEngine()],
  }
})()

const section13 = (() => {
  interface Person {
    name: string
    age: number
  }

  interface Employee extends Person {
    salary: number
  }

  const employee: Employee = {
    name: 'Bekzod',
    age: 29,
    salary: 7800000,
  }

  return {
    id: 13,
    title: 'Interface extends',
    description: '`Employee` interfeysi `Person` interfeysidan meros oldi.',
    result: [formatJson(employee)],
  }
})()

const section14 = (() => {
  class Calculator {
    static add(a: number, b: number) {
      return a + b
    }

    static subtract(a: number, b: number) {
      return a - b
    }

    static multiply(a: number, b: number) {
      return a * b
    }
  }

  return {
    id: 14,
    title: 'Static xususiyatlar',
    description: '`Calculator` metodlari instance olmasdan ishlatildi.',
    result: [
      `Calculator.add(20, 5) = ${Calculator.add(20, 5)}`,
      `Calculator.subtract(20, 5) = ${Calculator.subtract(20, 5)}`,
      `Calculator.multiply(4, 6) = ${Calculator.multiply(4, 6)}`,
    ],
  }
})()

const section15 = (() => {
  interface IBook {
    title: string
    author: string
    isAvailable: boolean
  }

  class Library {
    private books: IBook[] = []

    addBook(book: IBook) {
      this.books.push(book)
    }

    findBook(title: string) {
      return this.books.find((book) => book.title === title)
    }

    listBooks() {
      return this.books
    }
  }

  const library = new Library()

  library.addBook({
    title: 'Clean Code',
    author: 'Robert C. Martin',
    isAvailable: true,
  })
  library.addBook({
    title: 'You Don’t Know JS',
    author: 'Kyle Simpson',
    isAvailable: false,
  })

  const foundBook = library.findBook('Clean Code')

  return {
    id: 15,
    title: 'Kutubxona tizimi',
    description: '`IBook` va `Library` bilan kitob qo‘shish hamda qidirish bajarildi.',
    result: [
      `Jami kitoblar: ${library.listBooks().length}`,
      foundBook
        ? `Topildi: ${foundBook.title} — ${foundBook.author} (${foundBook.isAvailable ? 'mavjud' : 'band'})`
        : 'Kitob topilmadi.',
      formatJson(library.listBooks()),
    ],
  }
})()

export const exerciseSections: ExerciseSection[] = [
  section1,
  section2,
  section3,
  section4,
  section5,
  section6,
  section7,
  section8,
  section9,
  section10,
  section11,
  section12,
  section13,
  section14,
  section15,
]
