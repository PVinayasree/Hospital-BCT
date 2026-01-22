from flask import Flask, request, jsonify
from web3_config import w3, account
from iomt import generate_vitals
import json
import os

app = Flask(__name__)

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
with open(os.path.join(BASE_DIR, "HealthcareABI.json")) as f:
    abi = json.load(f)

contract_address = "0x473ECDEaD664cdd59Ca9387F827556A55840Ad06"
contract = w3.eth.contract(address=contract_address, abi=abi)

@app.route("/admit", methods=["POST"])
def admit():
    pid = request.json["pid"]
    h = generate_vitals()
    tx = contract.functions.addRecord(pid, h, "OPD").transact({"from": account})
    w3.eth.wait_for_transaction_receipt(tx)
    return jsonify({"status": "admitted", "hash": h})

@app.route("/icu", methods=["POST"])
def icu():
    pid = request.json["pid"]
    h = generate_vitals()
    tx = contract.functions.addRecord(pid, h, "ICU").transact({"from": account})
    w3.eth.wait_for_transaction_receipt(tx)
    return jsonify({"status": "icu updated", "hash": h})

@app.route("/records/<pid>")
def records(pid):
    count = contract.functions.getRecordCount(pid).call()
    result = []
    for i in range(count):
        r = contract.functions.getRecord(pid, i).call()
        result.append({"hash": r[0], "time": r[1], "dept": r[2]})
    return jsonify(result)

if __name__ == "__main__":
    app.run(debug=True)
