const fs = require('fs');
const path = require('path');

const DATA_DIR = path.join(__dirname, '../data');
if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR);
}

class JsonDb {
    constructor(collectionName) {
        this.filePath = path.join(DATA_DIR, `${collectionName}.json`);
        if (!fs.existsSync(this.filePath)) {
            fs.writeFileSync(this.filePath, JSON.stringify([]));
        }
    }

    async find(query = {}) {
        const data = JSON.parse(fs.readFileSync(this.filePath));
        return data.filter(item => {
            for (let key in query) {
                if (item[key] !== query[key]) return false;
            }
            return true;
        });
    }

    async findOne(query = {}) {
        const data = await this.find(query);
        return data[0] || null;
    }

    async findById(id) {
        const data = JSON.parse(fs.readFileSync(this.filePath));
        return data.find(item => item._id === id);
    }

    async findByIdAndUpdate(id, update, options = {}) {
        let data = JSON.parse(fs.readFileSync(this.filePath));
        const index = data.findIndex(item => item._id === id);
        if (index === -1) return null;

        data[index] = { ...data[index], ...update, updatedAt: new Date().toISOString() };
        fs.writeFileSync(this.filePath, JSON.stringify(data, null, 2));
        return data[index];
    }

    async findByIdAndDelete(id) {
        let data = JSON.parse(fs.readFileSync(this.filePath));
        const deletedItem = data.find(item => item._id === id);
        data = data.filter(item => item._id !== id);
        fs.writeFileSync(this.filePath, JSON.stringify(data, null, 2));
        return deletedItem;
    }

    async save(item) {
        let data = JSON.parse(fs.readFileSync(this.filePath));
        const newItem = {
            ...item,
            _id: Math.random().toString(36).substr(2, 9),
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };
        data.push(newItem);
        fs.writeFileSync(this.filePath, JSON.stringify(data, null, 2));
        return newItem;
    }

    async insertMany(items) {
        let data = JSON.parse(fs.readFileSync(this.filePath));
        const newItems = items.map(item => ({
            ...item,
            _id: Math.random().toString(36).substr(2, 9),
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        }));
        data.push(...newItems);
        fs.writeFileSync(this.filePath, JSON.stringify(data, null, 2));
        return newItems;
    }

    async deleteMany(query = {}) {
        fs.writeFileSync(this.filePath, JSON.stringify([]));
        return { deletedCount: 'all' };
    }
}

module.exports = JsonDb;
