const Logger = {
    INFO: 'INFO',
    WARN: 'WARN',
    ERROR: 'ERROR',

    log: function (level, message, data = null) {
        const timestamp = new Date().toISOString();
        const logEntry = {
            timestamp,
            level,
            message,
            data
        };

        const consoleStyle = {
            INFO: 'color: #2196F3; font-weight: bold;',
            WARN: 'color: #FF9800; font-weight: bold;',
            ERROR: 'color: #F44336; font-weight: bold;'
        };

        console.log(`%c[${level}] ${timestamp}: ${message}`, consoleStyle[level]);
        if (data) {
            console.log(data);
        }

        // In a real production app, you might send this to a remote logging service here
    },

    info: function (message, data) {
        this.log(this.INFO, message, data);
    },

    warn: function (message, data) {
        this.log(this.WARN, message, data);
    },

    error: function (message, data) {
        this.log(this.ERROR, message, data);
    }
};

export default Logger;
