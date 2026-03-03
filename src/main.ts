export function merge(collection_1: number[],collection_2: number[],collection_3: number[]): number[] {
  let c1 = 0;
  let c2 = collection_2.length - 1;
  let c3 = 0;

  const answer: number[] = [];
  const total = collection_1.length + collection_2.length + collection_3.length;

  while (answer.length < total) {
    const c1Value = c1 < collection_1.length ? collection_1[c1] : Infinity;
    const c2Value = c2 >= 0 ? collection_2[c2] : Infinity;
    const c3Value = c3 < collection_3.length ? collection_3[c3] : Infinity;

    if (c1Value <= c2Value && c1Value <= c3Value) {
      answer.push(c1Value);
      c1++;
    } else if (c2Value <= c1Value && c2Value <= c3Value) {
      answer.push(c2Value);
      c2--;
    } else {
      answer.push(c3Value);
      c3++;
    }
  }

  return answer;
}

function main(): void {
  const collection_1 = [1, 4, 7];
  const collection_2 = [9, 5, 2];
  const collection_3 = [0, 3, 8];

  const result = merge(collection_1, collection_2, collection_3);
  console.log(result);
}

main();