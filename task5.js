function longestCommonSuffix(strs) {
  if (strs.length === 0) return '';

  let suffix = strs[0];

  for (let i = 1; i < strs.length; i++) {
    const word = strs[i];

    while (!word.endsWith(suffix)) {
      suffix = suffix.slice(1);
      
      if (suffix.length < 2) {
        return "";
      }
    }
  }

  return suffix;
}

console.log(longestCommonSuffix(["цветок","поток","хлопок"])); 
console.log(longestCommonSuffix(["собака", "гоночная машина", "машина"])); 