function sumOfDistinct(arr1, arr2) {
  let sum = 0;

  // Step 1: Add elements from arr1 not present in arr2
  for (let i = 0; i < arr1.length; i++) {
    if (!arr2.includes(arr1[i])) {
      sum += arr1[i];
    }
  }

  // Step 2: Add elements from arr2 not present in arr1
  for (let j = 0; j < arr2.length; j++) {
    if (!arr1.includes(arr2[j])) {
      sum += arr2[j];
    }
  }

  return sum;
}

// Example usage:
let set1 = [3, 1, 7, 9];
let set2 = [2, 4, 1, 9, 3];

console.log("Sum of distinct elements:", sumOfDistinct(set1, set2));

function dot_product(v1, v2, n, psRef) {
  psRef.value = 0; // initialize
  for (let i = 0; i < n; i++) {
    psRef.value += v1[i] * v2[i];
  }
}

function check_orthogonality() {
  let v1 = [2, 3, -4];
  let v2 = [4, -8, 1];
  let n = v1.length;

  let ps = { value: 0 }; // simulate "pass by reference"
  dot_product(v1, v2, n, ps);

  if (ps.value === 0) {
    console.log("Vectors are orthogonal");
  } else {
    console.log("Vectors are not orthogonal");
  }
}

check_orthogonality();
