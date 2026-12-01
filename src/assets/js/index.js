const table = document.getElementById("fixed-table");
Array.from(table.rows).forEach((row) => {
  console.log(row);
  const cells = Array.from(row.cells);
  cells.forEach((cell) => {
    console.log(cell);
  });
});
