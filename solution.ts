//Problem 1 


type FormatValueType = string | number | boolean;

const formatValue  =  (value : FormatValueType) : string | number | boolean =>{

    if(typeof value === "string"){
        return value.toUpperCase();
    }
    if(typeof value === "number"){
        return value * 10
    }
    if(typeof value === "boolean"){
        return !value
    }
    return value;

}

// Problem 2

type LeanthType = string | any[];

const getLength = (value : LeanthType): number =>{
    if(typeof value === "string"){
        return value.length;
    }
    if(Array.isArray(value)){
        return value.length;
    }
    return 0
}



// Problem 3


class Person {
  name: string;
  age: number;

  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }

  getDetails(): string {
    return `Name: ${this.name}, Age: ${this.age}`;
  }
}



// Problem 4

type Item = {
  title: string;
  rating: number;
};

const filterByRating = (items: Item[]): Item[] => {
  return items.filter(item => item.rating >= 4);
};


// Problem 4

type User = {
  id: number;
  name: string;
  email: string;
  isActive: boolean;
};

const filterActiveUsers = (users: User[]): User[] => {
  return users.filter(user => user.isActive === true);
};



// Problem 6

interface Book {
  title: string;
  author: string;
  publishedYear: number;
  isAvailable: boolean;
}

const printBookDetails = (book: Book): void => {
  const availability = book.isAvailable ? "Yes" : "No";
  console.log(
    `Title: ${book.title}, Author: ${book.author}, Published: ${book.publishedYear}, Available: ${availability}`
  );
};





// Problem 7 

const getUniqueValues = (
  arr1: (string | number)[],
  arr2: (string | number)[]
): (string | number)[] => {
  const result: (string | number)[] = [];

  const pushIfNotExists = (value: string | number) => {
    let exists = false;

    for (let i = 0; i < result.length; i++) {
      if (result[i] === value) {
        exists = true;
        break;
      }
    }

    if (!exists) {
      result.push(value);
    }
  };

  for (let val of arr1) {
    pushIfNotExists(val);
  }

  for (let val of arr2) {
    pushIfNotExists(val);
  }

  return result;
};



// Problem 8
type Product = {
  name: string;
  price: number;
  quantity: number;
  discount?: number;
};

const calculateTotalPrice = (products: Product[]): number => {
  if (products.length === 0) return 0;

  return products.reduce((total, item) => {
    const basePrice = item.price * item.quantity;

    const finalPrice = item.discount
      ? basePrice - basePrice * (item.discount / 100)
      : basePrice;

    return total + finalPrice;
  }, 0);
};




