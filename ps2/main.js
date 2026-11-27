function moveLastFourToFront(items) {
  let endItems = items.splice(-4, 4);
  items.unshift(...endItems);
  return items;
}

let fruitList = [
  "Apple", "Banana", "Orange", "Mango", "Pineapple",
  "Grapes", "Strawberry", "Watermelon", "Peach", "Kiwi"
];

console.log("Original Fruits List:", fruitList);
let updatedList = moveLastFourToFront(fruitList);
console.log("After moving last 4 to front:", updatedList);
