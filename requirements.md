### Context

+ Lets build a webapp for children.
+ This app is a training and quiz app
+ It trains kids on certain predefined pictures and the names of the pictures in their native language.
+ Intent of this app is to teach kids native language.
+ App user should be able to upload any picture and record a sound along with that picture.
+ The uploaded pictures should be used in training where the kid on clicking the picture hears the voice.
+ Users must authenticate with Google to access the app.
+ Each user has their own private collection of picture-audio pairs.


### Usage

+ Authentication
    + Users must sign in with their Google account before accessing the app.
    + User profile displays in the header with sign-out option.
    + Each user's data is stored privately and securely.

+ Parent workflow - Upload mode
    + Upload pictures and corresponding sound for each picture.
    + Record audio using microphone for each uploaded picture.
    + View, edit, and delete existing picture-audio pairs.

+ Kid workflow - Training mode
    + Show the pictures one at a time to kids and play the corresponding sound when the picture is clicked.
    + Allow kids to explore and learn at their own pace.

+ Kid workflow - Quiz mode
    + Play a sound and show multiple picture options (typically 4 choices).
    + Kids must select the correct picture that matches the sound.
    + Provide instant feedback on correct/incorrect answers.
    + Track score throughout the quiz.
    + Show final results with percentage and encouraging feedback.
    + Allow kids to replay the sound as many times as needed during each question.
    + Randomize question order and answer options for variety.
    



