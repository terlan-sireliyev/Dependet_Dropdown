// -------------------- 🌍 Выбор страны и города --------------------
// Этот скрипт автоматически обновляет список городов в зависимости
// от выбранной страны. После выбора страны пользователь получает
// доступные варианты городов без перезагрузки страницы.
// ---------------------------------------------------------------

const countrySelect = document.getElementById("countrySelect");
const citySelect = document.getElementById("citySelect");

const cities = {
  az: ["Баку", "Гянджа", "Сумгаит", "Шеки", "Лянкяран"],
  tr: ["Стамбул", "Анкара", "Измир", "Анталья", "Бурса"],
  ru: ["Москва", "Санкт-Петербург", "Казань", "Новосибирск", "Сочи"],
  by: ["Минск", "Гомель", "Могилёв", "Витебск", "Гродно"],
  us: ["Нью-Йорк", "Лос-Анджелес", "Чикаго", "Хьюстон", "Майами"],
  uk: ["Лондон", "Манчестер", "Ливерпуль", "Бристоль", "Эдинбург"],
};

countrySelect.addEventListener("change", () => {
  const country = countrySelect.value;
  citySelect.innerHTML = `<option value="" disabled selected>🏙️ Выберите город</option>`;

  if(cities[country]){
    cities[country].forEach(el => {
      const option = document.createElement('option');
      option.value = el
      option.innerText = el;
      citySelect.appendChild(option)
    });
    citySelect.classList.remove('hidden')
  }else{
    citySelect.classList.add('hidden')
  }
});
