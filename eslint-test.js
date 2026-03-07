// 这是一个ESLint测试文件
const message = 'Hello World';
console.log(message);

// 以下是一些可能触发ESLint规则的代码
console.log('This is a console log'); // 可能会触发no-console规则

// 未使用的变量
const unusedVariable = 'This variable is not used';

// 调试语句
debugger; // 可能会触发no-debugger规则