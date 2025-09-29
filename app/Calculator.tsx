import React, { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Calculator() {
  const [display, setDisplay] = useState("0");
  const [firstNumber, setFirstNumber] = useState<number | null>(null);
  const [operator, setOperator] = useState(null);
  const [waitingForSecondNumber, setWaitingForSecondNumber] = useState(false);

  const inputNumber = (num: any) => {
    if (waitingForSecondNumber) {
      setDisplay(String(num));
      setWaitingForSecondNumber(false);
    } else {
      setDisplay(display === "0" ? String(num) : display + num);
    }
  };

  const inputOperation = (nextOperator: any) => {
    const inputValue = parseFloat(display);

    if (firstNumber === null) {
      setFirstNumber(inputValue);
    } else if (operator) {
      const currentValue = firstNumber || 0;
      const newValue = calculate(currentValue, inputValue, operator);

      setDisplay(String(newValue));
      setFirstNumber(newValue);
    }

    setWaitingForSecondNumber(true);
    setOperator(nextOperator);
  };

  const calculate = (firstValue: any, secondValue: any, operation: any) => {
    switch (operation) {
      case "+":
        return firstValue + secondValue;
      case "-":
        return firstValue - secondValue;
      case "*":
        return firstValue * secondValue;
      case "/":
        return secondValue !== 0 ? firstValue / secondValue : 0;
      default:
        return secondValue;
    }
  };

  const performCalculation = () => {
    const inputValue = parseFloat(display);

    if (firstNumber !== null && operator) {
      const newValue = calculate(firstNumber, inputValue, operator);
      setDisplay(String(newValue));
      setFirstNumber(null);
      setOperator(null);
      setWaitingForSecondNumber(true);
    }
  };

  const clear = () => {
    setDisplay("0");
    setFirstNumber(null);
    setOperator(null);
    setWaitingForSecondNumber(false);
  };

  const Button = ({
    onPress,
    title,
    style,
  }: {
    onPress: () => void;
    title: string;
    style?: any;
  }) => (
    <TouchableOpacity style={[styles.button, style]} onPress={onPress}>
      <Text style={styles.buttonText}>{title}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.display}>
        <Text style={styles.displayText}>{display}</Text>
      </View>

      <View style={styles.buttonGrid}>
        <View style={styles.row}>
          <Button title="C" onPress={clear} style={styles.clearButton} />
          <Button
            title="/"
            onPress={() => inputOperation("/")}
            style={styles.operatorButton}
          />
          <Button
            title="*"
            onPress={() => inputOperation("*")}
            style={styles.operatorButton}
          />
          <Button
            title="-"
            onPress={() => inputOperation("-")}
            style={styles.operatorButton}
          />
        </View>

        <View style={styles.row}>
          <Button title="7" onPress={() => inputNumber(7)} />
          <Button title="8" onPress={() => inputNumber(8)} />
          <Button title="9" onPress={() => inputNumber(9)} />
          <Button
            title="+"
            onPress={() => inputOperation("+")}
            style={styles.operatorButton}
          />
        </View>

        <View style={styles.row}>
          <Button title="4" onPress={() => inputNumber(4)} />
          <Button title="5" onPress={() => inputNumber(5)} />
          <Button title="6" onPress={() => inputNumber(6)} />
          <Button
            title="="
            onPress={performCalculation}
            style={styles.equalsButton}
          />
        </View>

        <View style={styles.row}>
          <Button title="1" onPress={() => inputNumber(1)} />
          <Button title="2" onPress={() => inputNumber(2)} />
          <Button title="3" onPress={() => inputNumber(3)} />
          <Button title="0" onPress={() => inputNumber(0)} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
    padding: 20,
  },
  display: {
    backgroundColor: "#333",
    padding: 20,
    marginBottom: 20,
    borderRadius: 10,
  },
  displayText: {
    color: "#fff",
    fontSize: 32,
    textAlign: "right",
    fontWeight: "bold",
  },
  buttonGrid: {
    flex: 1,
  },
  row: {
    flexDirection: "row",
    marginBottom: 10,
  },
  button: {
    flex: 1,
    backgroundColor: "#fff",
    margin: 5,
    padding: 20,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  buttonText: {
    color: "#666",
    fontSize: 24,
    fontWeight: "bold",
  },
  operatorButton: {
    backgroundColor: "#ff9500",
  },
  equalsButton: {
    backgroundColor: "#ff9500",
  },
  clearButton: {
    backgroundColor: "#a6a6a6",
  },
});