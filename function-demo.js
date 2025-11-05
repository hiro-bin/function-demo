// 일급객체

// 1. js 함수는 함수의 실제 매개변수가 될 수 있다.
function foo(arg) {
    arg();
}
function bar() {
    console.log('bar');
}
foo(bar);

// 2. js 함수는 함수의 반환값이 될 수 있다.
function foo(arg) {
    return arg;
}
function bar() {
    console.log('bar');
}
foo(bar)();

// 3. js 함수는 할당명령문의 대상이 될 수 있다. 4. js 함수는 동일비교의 대상이 될 수 있다.
const foo = function (arg) {
    return arg;
};
console.log(foo(1));


// 매개변수

// 1. 기본값 매개변수
function foo(arg) {
    console.log(arg);   
}
function foo1(arg=1) {
    console.log(arg);   
}
foo();
foo1();

// 2. 나머지 매개변수
function foo(arg, ...rest) {
    console.log(rest);
}
foo(1, 2, 3);

// 3. arguments 객체
function foo(arg, ...rest) {
    console.log(arguments);
}
foo(1, 2, 3, 4);


// 함수 생성 방법

// 1. 함수 선언문
function foo() {
    console.log('foo');
}
foo();

// 2. 함수 표현식
const foo1 = function () {
    console.log('foo2');
};
foo1();

// 3. Function 생성자 함수
const foo2 = new Function("console.log('foo3')");
foo2();

// 4. 화살표 함수 표현식
const foo3 = () => {
    console.log('foo4');
};
foo3();