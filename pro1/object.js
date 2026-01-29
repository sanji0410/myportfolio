function student (name,sec,mar  ){
this.name=name;
this.sec=sec;
this.mar=mar ;
console.log(typeof(student));
}

const s1=new student("san","b","99");
console.log(typeof(s1));
console.log(s1);

const s2=new student("van","b","94");
console.log(typeof(s2)) ;
console.log(s2);

//array//
const arr=[];
const arr1=[1,2,3,4,5,6];
console.log(typeof(arr1))
console.log(arr1)

arr1.push(77);
console.log(arr1)
console.log(arr1.length)


 arr1.pop();
 console.log(arr1)

arr1.shift()
console.log(arr1)

arr1.unshift()
console.log(arr1)

