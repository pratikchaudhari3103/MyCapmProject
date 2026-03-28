const cds = require('@sap/cds');

module.exports = cds.service.impl(async function () {

    const { Worker } = this.entities;

    this.on('hike', async (req) => {

        const { ID } = req.data;

        if (!ID) {
            return req.reject(400, 'ID is Required');
        }

        console.log(`Receive request to increment worker with id: ${ID}`);

        const tx = cds.transaction(req);

        try {

            // read worker
            const workers = await tx.read(Worker).where({ ID: ID });

            if (!workers || workers.length === 0) {
                await tx.rollback();
                return req.reject(404, `Worker with id: ${ID} not found`);
            }

            const currentSalary = workers[0].salaryAmount;

            console.log(`Current salary of worker ${ID} is ${currentSalary}`);

            // update salary
            const result = await tx.update(Worker)
                .set({ salaryAmount: currentSalary + 2000 })
                .where({ ID: ID });

            if (result === 0) {
                await tx.rollback();
                return req.reject(500, 'Failed to update worker');
            }

            // read updated worker
            const updatedWorker = await tx.read(Worker).where({ ID: ID });

            await tx.commit();

            console.log(`Worker with ID ${ID} updated successfully`);

            return {
                message: "Incremented",
                Worker: updatedWorker[0]
            };

        } catch (error) {

            console.error('Error during hike action:', error);

            try {
                await tx.rollback();
            } catch (rollbackerror) {
                console.error("Rollback failed:", rollbackerror);
            }

            return req.reject(500, `Error: ${error.message}`);
        }

    });

});