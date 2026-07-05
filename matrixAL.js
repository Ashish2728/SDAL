// =========================================
// MATRIX ANALYSIS CALCULATOR
// =========================================

// ---------- HTML ELEMENTS ----------

const order = document.getElementById("order");

const generateBtn = document.getElementById("generate");

const calculateBtn = document.getElementById("calculate");

const matrixInput = document.getElementById("matrixInput");

const determinantBox = document.getElementById("determinant");

const traceBox = document.getElementById("trace");

const rankBox = document.getElementById("rank");

const matrixTypeBox = document.getElementById("matrixType");

const transposeBox = document.getElementById("transposeMatrix");

const inverseBox = document.getElementById("inverseMatrix");

const adjointBox = document.getElementById("adjointMatrix");


// =========================================
// GENERATE MATRIX
// =========================================

function generateMatrix(){

    const n = Number(order.value);

    matrixInput.innerHTML = "";

    matrixInput.style.gridTemplateColumns =
    `repeat(${n},55px)`;

    for(let i=0;i<n*n;i++){

        const input = document.createElement("input");

        input.type = "number";

        input.value = "";

        input.placeholder = "0";

        matrixInput.appendChild(input);

    }

}


// =========================================
// READ MATRIX
// =========================================

function getMatrix(){

    const n = Number(order.value);

    const inputs =
    matrixInput.querySelectorAll("input");

    let matrix = [];

    let index = 0;

    for(let i=0;i<n;i++){

        matrix[i]=[];

        for(let j=0;j<n;j++){

            matrix[i][j] =
            Number(inputs[index].value || 0);

            index++;

        }

    }

    return matrix;

}


// =========================================
// DISPLAY MATRIX
// =========================================

function displayMatrix(container,matrix){

    container.innerHTML="";

    const n = matrix.length;

    container.style.gridTemplateColumns =
    `repeat(${n},55px)`;

    for(let i=0;i<n;i++){

        for(let j=0;j<n;j++){

            const box =
            document.createElement("input");

            box.type="text";

            box.readOnly=true;

            box.value =
            Number(matrix[i][j].toFixed(3));

            container.appendChild(box);

        }

    }

}


// =========================================
// CLONE MATRIX
// =========================================

function cloneMatrix(matrix){

    return matrix.map(row=>[...row]);

}


// =========================================
// IDENTITY MATRIX
// =========================================

function identityMatrix(n){

    let I=[];

    for(let i=0;i<n;i++){

        I[i]=[];

        for(let j=0;j<n;j++){

            if(i===j)

                I[i][j]=1;

            else

                I[i][j]=0;

        }

    }

    return I;

}


// =========================================
// EVENTS
// =========================================

order.addEventListener("change", generateMatrix);

generateMatrix();

generateMatrix();

// =========================================
// GET MINOR MATRIX
// =========================================

function getMinor(matrix,row,col){

    let minor=[];

    for(let i=0;i<matrix.length;i++){

        if(i===row) continue;

        let temp=[];

        for(let j=0;j<matrix.length;j++){

            if(j===col) continue;

            temp.push(matrix[i][j]);

        }

        minor.push(temp);

    }

    return minor;

}


// =========================================
// RECURSIVE DETERMINANT
// Works for ANY n × n matrix
// =========================================

function determinant(matrix){

    const n=matrix.length;

    // ---------- 1 × 1 ----------

    if(n===1){

        return matrix[0][0];

    }

    // ---------- 2 × 2 ----------

    if(n===2){

        return matrix[0][0]*matrix[1][1]

             - matrix[0][1]*matrix[1][0];

    }

    // ---------- n × n ----------

    let det=0;

    for(let j=0;j<n;j++){

        let sign=(j%2===0)?1:-1;

        det+=

            sign

            *

            matrix[0][j]

            *

            determinant(

                getMinor(matrix,0,j)

            );

    }

    return det;

}



// =========================================
// TRACE
// =========================================

function trace(matrix){

    let sum=0;

    for(let i=0;i<matrix.length;i++){

        sum+=matrix[i][i];

    }

    return sum;

}



// =========================================
// TRANSPOSE
// =========================================

function transpose(matrix){

    let n=matrix.length;

    let result=[];

    for(let i=0;i<n;i++){

        result[i]=[];

        for(let j=0;j<n;j++){

            result[i][j]=matrix[j][i];

        }

    }

    return result;

}

// =========================================
// GAUSS-JORDAN INVERSE
// =========================================

function inverse(matrix){

    const n = matrix.length;

    let A = cloneMatrix(matrix);

    let I = identityMatrix(n);

    for(let i=0;i<n;i++){

        // ---------- FIND BEST PIVOT ----------

        let maxRow = i;

        for(let k=i+1;k<n;k++){

            if(Math.abs(A[k][i]) > Math.abs(A[maxRow][i])){

                maxRow = k;

            }

        }

        // ---------- SWAP ROWS ----------

        [A[i],A[maxRow]] = [A[maxRow],A[i]];

        [I[i],I[maxRow]] = [I[maxRow],I[i]];

        // ---------- CHECK SINGULAR ----------

        if(A[i][i]===0){

            return null;

        }

        // ---------- MAKE PIVOT = 1 ----------

        let pivot = A[i][i];

        for(let j=0;j<n;j++){

            A[i][j] /= pivot;

            I[i][j] /= pivot;

        }

        // ---------- MAKE OTHER ROWS ZERO ----------

        for(let k=0;k<n;k++){

            if(k!==i){

                let factor = A[k][i];

                for(let j=0;j<n;j++){

                    A[k][j] -= factor*A[i][j];

                    I[k][j] -= factor*I[i][j];

                }

            }

        }

    }

    return I;

}



// =========================================
// MATRIX RANK
// =========================================

function rank(matrix){

    let A = cloneMatrix(matrix);

    let rows = A.length;

    let cols = A[0].length;

    let rank = 0;

    let row = 0;

    for(let col=0;col<cols && row<rows;col++){

        let pivot = row;

        for(let i=row+1;i<rows;i++){

            if(Math.abs(A[i][col]) >

               Math.abs(A[pivot][col])){

                pivot = i;

            }

        }

        if(Math.abs(A[pivot][col]) < 1e-10){

            continue;

        }

        [A[row],A[pivot]]=[A[pivot],A[row]];

        let div = A[row][col];

        for(let j=col;j<cols;j++){

            A[row][j]/=div;

        }

        for(let i=0;i<rows;i++){

            if(i!==row){

                let factor=A[i][col];

                for(let j=col;j<cols;j++){

                    A[i][j]-=

                    factor*A[row][j];

                }

            }

        }

        rank++;

        row++;

    }

    return rank;

}

// =========================================
// COFACTOR MATRIX
// =========================================

function cofactorMatrix(matrix){

    const n = matrix.length;

    let cofactor = [];

    for(let i=0;i<n;i++){

        cofactor[i] = [];

        for(let j=0;j<n;j++){

            let sign = ((i+j)%2===0) ? 1 : -1;

            cofactor[i][j] =

                sign *

                determinant(

                    getMinor(matrix,i,j)

                );

        }

    }

    return cofactor;

}



// =========================================
// ADJOINT MATRIX
// =========================================

function adjoint(matrix){

    return transpose(

        cofactorMatrix(matrix)

    );

}



// =========================================
// MATRIX TYPE
// =========================================

function matrixType(matrix){

    const det = determinant(matrix);

    if(Math.abs(det) < 1e-10){

        return {

            type : "Singular Matrix",

            color : "error"

        };

    }

    return{

        type : "Non-Singular Matrix",

        color : "success"

    };

}



// =========================================
// CLEAR RESULT MATRICES
// =========================================

function clearMatrices(){

    transposeBox.innerHTML="";

    adjointBox.innerHTML="";

    inverseBox.innerHTML="";

}


// =========================================
// ANALYZE MATRIX
// =========================================

calculateBtn.addEventListener("click", () => {

    clearMatrices();

    const matrix = getMatrix();

    // ---------- BASIC RESULTS ----------

    const det = determinant(matrix);

    determinantBox.innerHTML = Number(det.toFixed(4));

    traceBox.innerHTML = Number(trace(matrix).toFixed(4));

    rankBox.innerHTML = rank(matrix);

    // ---------- MATRIX TYPE ----------

    const type = matrixType(matrix);

    matrixTypeBox.innerHTML = type.type;

    matrixTypeBox.className = "value " + type.color;

    // ---------- TRANSPOSE ----------

    const trans = transpose(matrix);

    displayMatrix(transposeBox, trans);

    // ---------- ADJOINT ----------

    const adj = adjoint(matrix);

    displayMatrix(adjointBox, adj);

    // ---------- INVERSE ----------

    const inv = inverse(matrix);

    if(inv === null){

        inverseBox.innerHTML = `
            <div class="error" style="
                text-align:center;
                padding:20px;
                font-size:18px;
                font-weight:bold;
            ">
                ❌ Inverse Does Not Exist
            </div>
        `;

    }
    else{

        displayMatrix(inverseBox, inv);

    }

});



// =========================================
// AUTO GENERATE WHEN ORDER CHANGES
// =========================================

order.addEventListener("change", generateMatrix);



// =========================================
// GENERATE DEFAULT MATRIX
// =========================================

generateMatrix();