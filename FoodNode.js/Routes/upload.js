  const router = require('express').Router();
  var fs = require('fs');
  const multer = require('multer');
  // const ffmpeg = require('fluent-ffmpeg')

  const storage = multer.diskStorage({
    destination: (req, file, cb) => {
      console.log("destination");
      cb(null, "../../uploads/")
    },
    filename: (req, file, cb) => {
      console.log("file nme");
      cb(null, Date.now().toString(     ))
    },
  })

  const uploadStorage = multer({ storage: storage })

  // router.post('/multer/:id', upload.single('File'), (req, res) => {
  //     console.log(req," this is req of file upload")
  //   res.json({ status: 1, fileName: req.file.filename })
  // })

router.post("/single", uploadStorage.single("file"), (req, res) => {
    try{
      console.log("this is fiel >>>>>>>>>>>>>>>>>>>>>", req.file);
  return res.send("Single file")
    }catch(err) {
      console.log("err //////////", err)
    }
});

router.post("/multiple", uploadStorage.array("file", 10), (req, res) => {
  console.log("this is fiel >>>>>>>>>>>>>>>>>>>>>", req, req.files);

  return res.send("Multiple files")
});

router.get( 'get' ,(req, res) => {
  console.log("entered get funs----------------")
});






router.post('/fs', (req, res) => {
  let b = req.body
  console.log(b)
  let name = b.name.split('.')
  name = Date.now().toString() + '.' + name[name.length - 1]
  let img = b.image

  let realFile = Buffer.from(img, 'base64')
  fs.writeFile('../../uploads/' + name, realFile, function (err) {
    if (err) console.log(err)
  })

  res.json({ status: 1, fileName: name })
  // res.json({status:1, fileName: '123'})
})

router.post('/video', (req, res) => {
  let b = req.body
  let thumbnail = []
  let name = b.name.split('.')
  name = Date.now().toString() + '.' + name[name.length - 1]
  let video = b.file.replace(/^data:(.*?);base64,/, '') // <--- make it any type
  video = video.replace(/ /g, '+')
  // let video = b.file;
  fs.writeFile('./uploads/' + name, video, 'base64', function (err) {
    if (err) console.log(err, '000000000000-----46')
  })
  ffmpeg(`./uploads/${name}`)
    .on('filenames', function (fileNames) {
      console.log('Will generate ' + fileNames)
      thumbnail = fileNames
    })
    .on('end', function (stdout, stderr) {
      res.json({ status: 1, thumbnail, videoName: name })
    })
    .on('error', function (err) {
      console.log('an error happened: ' + err.message)
    })
    .takeScreenshots({
      timestamps: ['10%'],
      filename: `${Date.now()}`,
      folder: './uploads',
    })
})

module.exports = router