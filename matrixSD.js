// =====================================
// MATRIX MULTIPLICATION & DIVISION
// =====================================

const multiplyBtn = document.getElementById("multiplyBtn");
const divisionBtn = document.getElementById("divisionBtn");

const symbol = document.getElementById("symbol");
const matrixBTitle = document.getElementById("matrixBTitle");

const noteHeading = document.getElementById("noteHeading");
const noteText = document.getElementById("noteText");

const rowsA = document.getElementById("rowsA");
const colsA = document.getElementById("colsA");

const rowsB = document.getElementById("rowsB");
const colsB = document.getElementById("colsB");

const matrixA = document.getElementById("matrixA");
const matrixB = document.getElementById("matrixB");

const noteBox = document.getElementById("noteBox");
const inverseLink = document.getElementById("inverseLink");

const resultMatrix = document.getElementById("resultMatrix");

let mode = "multiply";


// =====================================
// TAB SWITCHING
// =====================================

multiplyBtn.addEventListener("click", () => {

    mode = "multiply";

    multiplyBtn.classList.add("active");
    divisionBtn.classList.remove("active");

    symbol.innerHTML = "×";

    matrixBTitle.innerHTML = "Matrix B";

    noteHeading.innerHTML = "📘 Multiplication Rule";

    noteText.innerHTML =
        "Matrix multiplication is possible only when the number of columns of Matrix A equals the number of rows of Matrix B.";

    // Hide inverse calculator link
    inverseLink.style.display = "none";

});

divisionBtn.addEventListener("click", () => {

    mode = "division";

    divisionBtn.classList.add("active");
    multiplyBtn.classList.remove("active");

    symbol.innerHTML = "÷";

    matrixBTitle.innerHTML = "Inverse Matrix (B⁻¹)";

    noteHeading.innerHTML = "📘 Division Rule";

    noteText.innerHTML =
        "Enter the inverse matrix (B⁻¹). Matrix division is performed using <strong>A × B⁻¹</strong>.";

    // Show inverse calculator link
    inverseLink.style.display = "inline-block";

});

// =====================================
// GENERATE MATRIX
// =====================================

function generateMatrix(container, rows, cols) {

    container.innerHTML = "";

    container.style.gridTemplateColumns =
        `repeat(${cols},48px)`;

    for (let i = 0; i < rows * cols; i++) {

        const input = document.createElement("input");

        input.type = "number";

        input.value = "";

        container.appendChild(input);

    }

}


// =====================================
// GENERATE MATRIX A
// =====================================

function generateMatrixA() {

    const rows = Number(rowsA.value);
    const cols = Number(colsA.value);

    generateMatrix(matrixA, rows, cols);

}


// =====================================
// GENERATE MATRIX B
// =====================================

function generateMatrixB() {

    const rows = Number(rowsB.value);
    const cols = Number(colsB.value);

    generateMatrix(matrixB, rows, cols);

}


// =====================================
// GENERATE BUTTONS
// =====================================

document
    .getElementById("generateA")
    .addEventListener("click", generateMatrixA);

document
    .getElementById("generateB")
    .addEventListener("click", generateMatrixB);


// Default 3 × 3 matrices

generateMatrixA();
generateMatrixB();


// =====================================
// READ MATRIX
// =====================================

function readMatrix(container, rows, cols) {

    const inputs = container.querySelectorAll("input");

    let matrix = [];

    let index = 0;

    for (let i = 0; i < rows; i++) {

        matrix[i] = [];

        for (let j = 0; j < cols; j++) {

            matrix[i][j] =
                Number(inputs[index].value || 0);

            index++;

        }

    }

    return matrix;

}


// =====================================
// CALCULATE BUTTON
// =====================================

document
.getElementById("calculate")
.addEventListener("click", () => {

    const rA = Number(rowsA.value);
    const cA = Number(colsA.value);

    const rB = Number(rowsB.value);
    const cB = Number(colsB.value);

    // Multiplication Validation

    if (cA !== rB) {

        alert(
            "Number of columns of Matrix A must equal the number of rows of Matrix B."
        );

        return;

    }

    const A = readMatrix(matrixA, rA, cA);

    const B = readMatrix(matrixB, rB, cB);

        // =====================================
    // MATRIX MULTIPLICATION
    // =====================================

    let result = [];

    for (let i = 0; i < rA; i++) {

        result[i] = [];

        for (let j = 0; j < cB; j++) {

            let sum = 0;

            for (let k = 0; k < cA; k++) {

                sum += A[i][k] * B[k][j];

            }

            result[i][j] = sum;

        }

    }

    // =====================================
    // CLEAR OLD RESULT
    // =====================================

    resultMatrix.innerHTML = "";

    resultMatrix.style.gridTemplateColumns =
        `repeat(${cB},48px)`;


            // =====================================
    // DISPLAY RESULT MATRIX
    // =====================================

    for (let i = 0; i < rA; i++) {

        for (let j = 0; j < cB; j++) {

            const input = document.createElement("input");

            input.type = "text";
            input.readOnly = true;
            input.value = result[i][j];

            resultMatrix.appendChild(input);

        }

    }

    // =====================================
    // DIVISION MESSAGE
    // =====================================

    if (mode === "division") {

        alert(
            "Division is performed as A × B⁻¹.\n\nPlease ensure that the second matrix entered is already the inverse matrix."
        );

    }

});