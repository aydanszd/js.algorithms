// İki object-i birləşdirin, eyni açarlar olduqda ikinci object-in dəyərini götür
const mergeObjects = (obj1, obj2) => ({ ...obj1, ...obj2 });