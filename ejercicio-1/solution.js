class MessageValidator {
  static normalize(message) {
    if (!message) return "";
    let normalized = "";

    for (let i = 0; i < message.length; i++) {
      if (message[i] !== message[i + 1]) {
        normalized += message[i];
      }
    }
    return normalized;
  }

  static validate(inst1, inst2, message) {
    const cleanMessage = this.normalize(message);

    return {
      res1: cleanMessage.includes(inst1) ? "SI" : "NO",
      res2: cleanMessage.includes(inst2) ? "SI" : "NO",
    };
  }
}

module.exports = MessageValidator;
