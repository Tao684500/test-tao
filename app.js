//ข้อ 1
    const arr = [
      ['a', 'b', 'c'],
      ['d', 'e', 'f'],
      ['g', 'h', 'i']
    ];

    const resultEl = document.getElementById('result');

    arr.forEach((row, index) => {
      const li = document.createElement('li');
      li.textContent = `${index + 1} => ${row.join('')}`;
      resultEl.appendChild(li);
    });

//ข้อ2
function transformArray(arr) {
  return arr.map((item, index) => {
    return {
      key: index + 1,
      value: item
    };
  });
}

const resultTransform = document.getElementById('array-transform-result');

const data = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
const result = transformArray(data);

result.forEach(obj => {
  const li = document.createElement('li');
  li.textContent = `key: ${obj.key}, value: ${obj.value}`;
  resultTransform.appendChild(li);
});


//ข้อ 5
const services = [
  {
    title: "Mountain View",
    desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    img: "วิว.jpg"
  },
  {
    title: "Beach Paradise",
    desc: "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    img: "วิว.jpg"
  },
  {
    title: "City Lights",
    desc: "Ut enim ad minim veniam, quis nostrud exercitation ullamco.",
    img: "วิว.jpg"
  },
  {
    title: "Forest Escape",
    desc: "Duis aute irure dolor in reprehenderit in voluptate velit esse.",
    img: "วิว.jpg"
  }
];

const container = document.querySelector('.responsive');

let html = '';
services.forEach(service => {
  html += `
    <div class="service-card">
      <div class="image">
        <img src="${service.img}" alt="${service.title}" />
      </div>
       <div class="detail-warp">
       <div class="detail">
         <h1 class="title">${service.title}</h1>
         <p class="lorem">${service.desc}</p>
         </div>
         <div class="btn">More Detail</div>
       </div>
    </div>
  `;
});

container.innerHTML = html;
