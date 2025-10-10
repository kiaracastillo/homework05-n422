const students = [

 { name: 'Alice', grades: [85, 92, 78, 90] },

 { name: 'Bob', grades: [75, 88, 95, 100] },

 { name: 'Charlie', grades: [60, 72, 68, 74] },

 { name: 'David', grades: [92, 88, 95, 98] },

 { name: 'Eve', grades: [100, 100, 100, 100] }

 ];

// mostrar nombres

document.querySelectorAll('p')[0].textContent += students.map(s => s.name).join(' ');

// todos pasaron
document.querySelectorAll('p')[1].textContent += students.every(s => s.grades.every(g => g >= 60));

// alguien con 100

    document.querySelectorAll('p')[2].textContent += students.some(s => s.grades.every(g => g === 100));



// promedios y top 
students.forEach
     (s => s.avg = s.grades.reduce((a, b) => a + b) / s.grades.length);


document.querySelectorAll
      ('p')[3].textContent += students.filter(s => s.avg >= 90).map(s => s.name).join(' ');

// lista 

students.forEach(s => {

      let li = document.createElement('li');

  li.textContent = `Name: ${s.name}, Average Grade: ${s.avg.toFixed(2)}`;


  document.getElementById('studentAvgs').appendChild(li);


      }

);


document.querySelectorAll('p')[5].textContent += students.reduce((t, s) => t + s.grades.length, 0);