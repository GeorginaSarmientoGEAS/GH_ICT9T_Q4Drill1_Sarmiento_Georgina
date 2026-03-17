// Electricity Consumption Classifier
function electricity_classifier () {
    let num1 = document.getElementById('num1').value;

    switch (true) {
        case (num1 < 100):
            document.getElementById('display1').innerHTML = 'Life Consumer - discounted electricity rates';
            break;

        case ( num1 < 200):
            document.getElementById('display1').innerHTML = 'Low Consumption - normal residential rates';
            break;

        case (num1 < 300):
            document.getElementById('display1').innerHTML = 'Average Consumption - typical electricity usage';
            break;

        // case (num1 < 400):
        //     document.getElementById('display1').innerHTML = 'High Consumption - higher electricity usage';
        //     break;

        case (500 < num1):
            document.getElementById('display1').innerHTML = 'Very High Consumption - heavy electricity users';
            break;

        default:
            document.getElementById('display1').innerHTML = 'High Consumption - higher electricity usage';
            break;
    }
}