***To run this you will need to put in your own api key for key value in `App.js`***

The bug is the weather component (weather card) occasionally not updating even though the location and weather data have updated. I originally belived it was due to react doing a shallow comparison when updating components and missing the tempature change as it was in an array, but this is not the case as it still occasionally works when the icon hasn't been changed but the tempature has been.
