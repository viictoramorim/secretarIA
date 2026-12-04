const calenda = {
  "2026-09-14": [{
    "title": "Reunião de Planejamento",
    "time": "14:00",
    "attendees": ["Ana", "Carlos", "Beatriz"]
  }],
  "2026-09-15": [{
    "title": "Entrega do Projeto",
    "time": "09:30"
  }],
  "2026-09-15": [{
    "title": "Almoço de Equipe",
    "time": "12:30",
    "attendees": ["Ana", "Carlos", "Beatriz", "João", "Mariana"]
  }],
  "2026-09-16": [{
    "title": "Apresentação para o Cliente",
    "time": "16:15",
    "attendees": ["João", "Mariana"]
  }],
  "2026-09-17": [{
    "title": "Revisão de Código",
    "time": "10:00"
  }],
  "2026-09-18": [{
    "title": "Retrospectiva da SPRINT",
    "time": "17:00",
    "attendees": ["Equipe de Desenvolvimento"]
  }],
}

const getTodayDate = {
  function: () => {
    return "2025-05-01";
  },
  declaration: {
    name: "getTodayDate",
    description: "Retorna a data de hoje no formato yyyy-mm-dd"
  }
}

const getEvents = {
  function: ({date}) => {
    return calendar[date] ?? [];
  },
  declaration:{
  name: "getEvents",
  description: "Retorna os eventos do calendário para um determinado dia",
  parameters: {
    type: "OBJECT",
    properties: {
      date: {
        type: "STRING",
        description: "A data para a qual queremos retornar os eventos, no formato yyyy-mm-dd",
      }
    },
    required: ["date"]
    }
  }
}

const scheduleEvent = {
  function: ({ title, date, time, attendees }) => {
    const eventList = calendar[date] ?? [];
    eventList.push({
      title: title,
      time: time,
      attendees: attendees ?? []
    })

    calendar[date = eventList];

    return "Evento adicionado com sucesso!";
  },
  declaration:{
  name: "scheduleEvent",
  description: "Marca um novo evento na agenda",
  parameters: {
    type: "OBJECT",
    properties: {
      title: {
        type: "STRING",
        description: "O titulo do evento",
      },
      date: {
        type: "STRING",
        description: "A data do evento, no formato yyyy-mm-dd",
      },
      time: {
        type: "STRING",
        description: "A hora do evento, no formato HH:MM",
      },
      attendees: {
        type: "ARRAY",
        items: { type: "STRING "},
        description: "Lista de nomes de convidados para o evento"
      }
    },
    required: ["title", "date", "time"]
    }
  }
}

const rescheduleEvent = {
  function: ({ title, date, newTime, attendees }) => {
    const eventList = calendar[date] ?? [];

    if (eventList === null) {
      return "Evento não encontrado"
    }

    eventList.findIndex(obj => obj.title === title);

    calendar[date][eventList].time = newTime

    return "Evento alterado com sucesso!";
  },
  declaration:{
  name: "rescheduleEvent",
  description: "Remarca um evento na agenda para um novo horário",
  parameters: {
    type: "OBJECT",
    properties: {
      title: {
        type: "STRING",
        description: "O titulo do evento para remarcar",
      },
      date: {
        type: "STRING",
        description: "A data do evento, no formato yyyy-mm-dd",
      },
      newTime: {
        type: "STRING",
        description: "A hora do evento, no formato HH:MM",
      },
    },
    required: ["title", "date", "newTime"]
    }
  }
}

const allFunctions = [getTodayDate, getEvents, scheduleEvent, rescheduleEvent];

export { allFunctions };
