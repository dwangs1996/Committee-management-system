const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

export async function getCommittees() {
  const token = localStorage.getItem("cms_token");

  const response = await fetch(`${API_BASE_URL}/api/committees`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to load committees");
  }

  return data.committees;
}

export async function createCommittee(committeeData) {
  const token = localStorage.getItem("cms_token");

  const response = await fetch(`${API_BASE_URL}/api/committees`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(committeeData),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to create committee");
  }

  return data.committee;
}

export async function getCommitteeMembers(committeeId) {
  const token = localStorage.getItem("cms_token");

  const response = await fetch(
    `${API_BASE_URL}/api/committees/${committeeId}/members`,
    {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to load committee members");
  }

  return data.members;
}

export async function addCommitteeMember(committeeId, memberData) {
  const token = localStorage.getItem("cms_token");

  const response = await fetch(
    `${API_BASE_URL}/api/committees/${committeeId}/members`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(memberData),
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to add committee member");
  }

  return data.member;
}

export async function getCommitteeMeetings(committeeId) {
  const token = localStorage.getItem("cms_token");

  const response = await fetch(
    `${API_BASE_URL}/api/committees/${committeeId}/meetings`,
    {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to load committee meetings");
  }

  return data.meetings;
}

export async function createCommitteeMeeting(committeeId, meetingData) {
  const token = localStorage.getItem("cms_token");

  const response = await fetch(
    `${API_BASE_URL}/api/committees/${committeeId}/meetings`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(meetingData),
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to create meeting");
  }

  return data.meeting;
}

export async function getMeetingAgendas(meetingId) {
  const token = localStorage.getItem("cms_token");

  const response = await fetch(`${API_BASE_URL}/api/meetings/${meetingId}/agendas`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to load meeting agendas");
  }

  return data.agendas;
}

export async function createMeetingAgenda(meetingId, agendaData) {
  const token = localStorage.getItem("cms_token");

  const response = await fetch(`${API_BASE_URL}/api/meetings/${meetingId}/agendas`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(agendaData),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to create agenda item");
  }

  return data.agenda;
}

export async function getMeetingDecisions(meetingId) {
  const token = localStorage.getItem("cms_token");

  const response = await fetch(`${API_BASE_URL}/api/meetings/${meetingId}/decisions`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to load meeting decisions");
  }

  return data.decisions;
}

export async function createMeetingDecision(meetingId, decisionData) {
  const token = localStorage.getItem("cms_token");

  const response = await fetch(`${API_BASE_URL}/api/meetings/${meetingId}/decisions`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(decisionData),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to create decision");
  }

  return data.decision;
}

export async function getMeetingActionItems(meetingId) {
  const token = localStorage.getItem("cms_token");

  const response = await fetch(`${API_BASE_URL}/api/meetings/${meetingId}/action-items`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to load action items");
  }

  return data.action_items;
}

export async function createMeetingActionItem(meetingId, actionItemData) {
  const token = localStorage.getItem("cms_token");

  const response = await fetch(`${API_BASE_URL}/api/meetings/${meetingId}/action-items`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(actionItemData),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to create action item");
  }

  return data.action_item;
}

export async function getMeetingDocuments(meetingId) {
  const token = localStorage.getItem("cms_token");

  const response = await fetch(`${API_BASE_URL}/api/meetings/${meetingId}/documents`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to load meeting documents");
  }

  return data.documents;
}

export async function createMeetingDocument(meetingId, documentFormData) {
  const token = localStorage.getItem("cms_token");

  const response = await fetch(`${API_BASE_URL}/api/meetings/${meetingId}/documents`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: documentFormData,
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to upload document");
  }

  return data.document;
}

export async function getAllMeetings() {
  const token = localStorage.getItem("cms_token");

  const response = await fetch(`${API_BASE_URL}/api/committees/1/meetings/all`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to load meetings");
  }

  return data.meetings;
}

export async function getAllActionItems() {
  const token = localStorage.getItem("cms_token");

  const response = await fetch(`${API_BASE_URL}/api/meetings/1/action-items/all`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to load action items");
  }

  return data.action_items;
}

export async function updateActionItemStatus(meetingId, actionItemId, status) {
  const token = localStorage.getItem("cms_token");

  const response = await fetch(
    `${API_BASE_URL}/api/meetings/${meetingId}/action-items/${actionItemId}/status`,
    {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ status }),
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to update action item status");
  }

  return data.action_item;
}

export async function updateMeeting(committeeId, meetingId, meetingData) {
  const token = localStorage.getItem("cms_token");

  const response = await fetch(
    `${API_BASE_URL}/api/committees/${committeeId}/meetings/${meetingId}`,
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(meetingData),
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to update meeting");
  }

  return data.meeting;
}

export async function updateCommittee(committeeId, committeeData) {
  const token = localStorage.getItem("cms_token");

  const response = await fetch(`${API_BASE_URL}/api/committees/${committeeId}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(committeeData),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to update committee");
  }

  return data.committee;
}