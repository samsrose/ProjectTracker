#!/bin/bash

# MongoDB Service Management Script for TimeTracker

case "$1" in
    start)
        echo "Starting MongoDB with replica set..."
        mongod --config mongod.conf --fork
        sleep 3
        echo "MongoDB started successfully!"
        ;;
    stop)
        echo "Stopping MongoDB..."
        pkill mongod
        echo "MongoDB stopped!"
        ;;
    restart)
        echo "Restarting MongoDB..."
        pkill mongod
        sleep 2
        mongod --config mongod.conf --fork
        sleep 3
        echo "MongoDB restarted successfully!"
        ;;
    status)
        if pgrep mongod > /dev/null; then
            echo "MongoDB is running"
            ps aux | grep mongod | grep -v grep
        else
            echo "MongoDB is not running"
        fi
        ;;
    init)
        echo "Initializing replica set..."
        mongosh --eval "rs.initiate()"
        echo "Replica set initialized!"
        ;;
    *)
        echo "Usage: $0 {start|stop|restart|status|init}"
        echo ""
        echo "Commands:"
        echo "  start   - Start MongoDB with replica set configuration"
        echo "  stop    - Stop MongoDB"
        echo "  restart - Restart MongoDB"
        echo "  status  - Check if MongoDB is running"
        echo "  init    - Initialize replica set (run once after first start)"
        exit 1
        ;;
esac 