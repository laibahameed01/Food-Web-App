
const Test = require('./testSchema');
const Student = require('./studentSchema');

async function populateData() {
  try {

    const tests = await Test.find();

    if (tests.length === 0) {
      console.log('No test documents found.');
      return;
    }

    const student = new Student({
      name: 'John Doe',
      age: 20,
      test: tests[0]._id
    });
    await student.save();

  
    const populatedStudents = await Student.find().populate('test');
    console.log('Populated student data:', populatedStudents);
  } catch (error) {
    console.error('Error:', error);
  }
}

module.exports = populateData;
