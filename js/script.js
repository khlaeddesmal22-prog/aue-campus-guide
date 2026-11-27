window.onload = function () {
    setupBuildingSearch();
    setupCountdown();
    setupClubFilter();
    setupAskUsForm();
    showSavedQuestions();
  };
  
  function setupBuildingSearch() {
    var searchBox = document.getElementById("buildingSearch");
    var buttons = document.querySelectorAll(".filter-btn");
    var cards = document.querySelectorAll(".building-item");
    var noResults = document.getElementById("noBuildingResults");
  
    if (!searchBox) return;
  
    var selectedCategory = "all";
  
    function filterCards() {
      var searchText = searchBox.value.toLowerCase();
      var count = 0;
  
      for (var i = 0; i < cards.length; i++) {
        var cardCategory = cards[i].getAttribute("data-category");
        var cardText = cards[i].textContent.toLowerCase();
  
        var categoryMatch = (selectedCategory === "all" || cardCategory === selectedCategory);
        var textMatch = cardText.includes(searchText);
  
        if (categoryMatch && textMatch) {
          cards[i].classList.remove("d-none");
          count++;
        } else {
          cards[i].classList.add("d-none");
        }
      }
  
      if (noResults) {
        if (count === 0) {
          noResults.classList.remove("d-none");
        } else {
          noResults.classList.add("d-none");
        }
      }
    }
  
    searchBox.addEventListener("input", filterCards);
  
    for (var j = 0; j < buttons.length; j++) {
      buttons[j].addEventListener("click", function () {
        for (var k = 0; k < buttons.length; k++) {
          buttons[k].classList.remove("active", "btn-navy");
          buttons[k].classList.add("btn-outline-secondary");
        }
        this.classList.add("active", "btn-navy");
        this.classList.remove("btn-outline-secondary");
  
        selectedCategory = this.getAttribute("data-filter");
        filterCards();
      });
    }
  }
  
  function setupCountdown() {
    var daysEl = document.getElementById("cd-days");
    var hoursEl = document.getElementById("cd-hours");
    var minsEl = document.getElementById("cd-mins");
    var secsEl = document.getElementById("cd-secs");
  
    if (!daysEl) return;
  
    var eventDate = new Date("January 18, 2027 09:00:00").getTime();
  
    function updateTimer() {
      var now = new Date().getTime();
      var distance = eventDate - now;
  
      if (distance <= 0) {
        daysEl.textContent = "0";
        hoursEl.textContent = "0";
        minsEl.textContent = "0";
        secsEl.textContent = "0";
        return;
      }
  
      var days = Math.floor(distance / (1000 * 60 * 60 * 24));
      var hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      var mins = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      var secs = Math.floor((distance % (1000 * 60)) / 1000);
  
      daysEl.textContent = days;
      hoursEl.textContent = hours;
      minsEl.textContent = mins;
      secsEl.textContent = secs;
    }
  
    updateTimer();
    setInterval(updateTimer, 1000);
  }
  
  function setupClubFilter() {
    var clubButtons = document.querySelectorAll(".club-filter-btn");
    var clubCards = document.querySelectorAll(".club-item");
  
    if (clubButtons.length === 0) return;
  
    for (var i = 0; i < clubButtons.length; i++) {
      clubButtons[i].addEventListener("click", function () {
        for (var k = 0; k < clubButtons.length; k++) {
          clubButtons[k].classList.remove("active", "btn-navy");
          clubButtons[k].classList.add("btn-outline-secondary");
        }
        this.classList.add("active", "btn-navy");
        this.classList.remove("btn-outline-secondary");
  
        var choice = this.getAttribute("data-club");
  
        for (var j = 0; j < clubCards.length; j++) {
          var type = clubCards[j].getAttribute("data-club");
          if (choice === "all" || type === choice) {
            clubCards[j].classList.remove("d-none");
          } else {
            clubCards[j].classList.add("d-none");
          }
        }
      });
    }
  }
  
  function setupAskUsForm() {
    var form = document.getElementById("askUsForm");
    if (!form) return;
  
    form.addEventListener("submit", function (event) {
      event.preventDefault();
  
      var fullName = document.getElementById("fullName");
      var studentId = document.getElementById("studentId");
      var studentEmail = document.getElementById("studentEmail");
      var phone = document.getElementById("phone");
      var topic = document.getElementById("topic");
      var questionText = document.getElementById("questionText");
      var successBox = document.getElementById("formSuccessAlert");
  
      var nameRegex = /^[A-Za-z ]{3,50}$/;
      var idRegex = /^[0-9]{7,10}$/;
      var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      var phoneRegex = /^(05|\+9715)[0-9]{8}$/;
  
      var isValid = true;
  
      if (!nameRegex.test(fullName.value.trim())) {
        fullName.classList.add("is-invalid");
        document.getElementById("fullNameError").textContent = "Please enter letters only (3 to 50 characters).";
        isValid = false;
      } else {
        fullName.classList.remove("is-invalid");
        fullName.classList.add("is-valid");
      }
  
      if (!idRegex.test(studentId.value.trim())) {
        studentId.classList.add("is-invalid");
        document.getElementById("studentIdError").textContent = "Student ID must be 7 to 10 numbers only.";
        isValid = false;
      } else {
        studentId.classList.remove("is-invalid");
        studentId.classList.add("is-valid");
      }
  
      if (!emailRegex.test(studentEmail.value.trim())) {
        studentEmail.classList.add("is-invalid");
        document.getElementById("studentEmailError").textContent = "Please enter a valid email (example: name@aue.ae).";
        isValid = false;
      } else {
        studentEmail.classList.remove("is-invalid");
        studentEmail.classList.add("is-valid");
      }
  
      if (!phoneRegex.test(phone.value.trim())) {
        phone.classList.add("is-invalid");
        document.getElementById("phoneError").textContent = "Enter a valid UAE number (example: 0501234567).";
        isValid = false;
      } else {
        phone.classList.remove("is-invalid");
        phone.classList.add("is-valid");
      }
  
      if (topic.value === "") {
        topic.classList.add("is-invalid");
        document.getElementById("topicError").textContent = "Please choose a topic.";
        isValid = false;
      } else {
        topic.classList.remove("is-invalid");
        topic.classList.add("is-valid");
      }
  
      if (questionText.value.trim().length < 10) {
        questionText.classList.add("is-invalid");
        document.getElementById("questionTextError").textContent = "Please write at least 10 characters.";
        isValid = false;
      } else {
        questionText.classList.remove("is-invalid");
        questionText.classList.add("is-valid");
      }
  
      if (!isValid) {
        successBox.classList.add("d-none");
        return;
      }
  
      var savedData = localStorage.getItem("aueCampusQuestions");
      var questionsList = savedData ? JSON.parse(savedData) : [];
  
      var newQuestion = {
        name: fullName.value.trim(),
        id: studentId.value.trim(),
        email: studentEmail.value.trim(),
        phone: phone.value.trim(),
        topic: topic.value,
        question: questionText.value.trim(),
        date: new Date().toLocaleDateString()
      };
  
      questionsList.push(newQuestion);
      localStorage.setItem("aueCampusQuestions", JSON.stringify(questionsList));
  
      successBox.classList.remove("d-none");
      successBox.classList.add("d-flex");
      form.reset();
  
      fullName.classList.remove("is-valid");
      studentId.classList.remove("is-valid");
      studentEmail.classList.remove("is-valid");
      phone.classList.remove("is-valid");
      topic.classList.remove("is-valid");
      questionText.classList.remove("is-valid");
    });
  }
  
  function showSavedQuestions() {
    var tableBody = document.getElementById("questionsTableBody");
    var tableWrapper = document.getElementById("questionsTableWrapper");
    var emptyMsg = document.getElementById("emptyQuestionsMsg");
    var countBadge = document.getElementById("questionCount");
    var clearBtn = document.getElementById("clearAllBtn");
  
    if (!tableBody) return;
  
    var savedData = localStorage.getItem("aueCampusQuestions");
    var questionsList = savedData ? JSON.parse(savedData) : [];
  
    if (countBadge) {
      countBadge.textContent = questionsList.length;
    }
  
    tableBody.innerHTML = "";
  
    if (questionsList.length === 0) {
      tableWrapper.classList.add("d-none");
      emptyMsg.classList.remove("d-none");
      if (clearBtn) clearBtn.classList.add("d-none");
      return;
    }
  
    emptyMsg.classList.add("d-none");
    tableWrapper.classList.remove("d-none");
    if (clearBtn) clearBtn.classList.remove("d-none");
  
    for (var i = 0; i < questionsList.length; i++) {
      var item = questionsList[i];
      var row = document.createElement("tr");
  
      var nameCell = document.createElement("td");
      nameCell.textContent = item.name;
  
      var idCell = document.createElement("td");
      idCell.textContent = item.id;
  
      var contactCell = document.createElement("td");
      contactCell.textContent = item.email + " / " + item.phone;
  
      var topicCell = document.createElement("td");
      topicCell.textContent = item.topic;
  
      var questionCell = document.createElement("td");
      questionCell.textContent = item.question;
  
      var dateCell = document.createElement("td");
      dateCell.textContent = item.date;
  
      var actionCell = document.createElement("td");
      var delBtn = document.createElement("button");
      delBtn.className = "btn btn-sm btn-outline-danger";
      delBtn.textContent = "Delete";
      delBtn.setAttribute("data-index", i);
  
      delBtn.addEventListener("click", function () {
        var index = Number(this.getAttribute("data-index"));
        questionsList.splice(index, 1);
        localStorage.setItem("aueCampusQuestions", JSON.stringify(questionsList));
        showSavedQuestions();
      });
  
      actionCell.appendChild(delBtn);
  
      row.appendChild(nameCell);
      row.appendChild(idCell);
      row.appendChild(contactCell);
      row.appendChild(topicCell);
      row.appendChild(questionCell);
      row.appendChild(dateCell);
      row.appendChild(actionCell);
  
      tableBody.appendChild(row);
    }
  
    if (clearBtn) {
      clearBtn.onclick = function () {
        localStorage.removeItem("aueCampusQuestions");
        showSavedQuestions();
      };
    }
  }