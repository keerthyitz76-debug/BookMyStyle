
print("Options")
print("0 - nope")
print("1 - serveral days")
print("2 - morethanhalf")
print("3 - ovverunaalum\n")


score = 0

while True:
 answer = int(input("1.Little interest or pleasure in doing things :"))
 if answer >= 0 and answer <=3:
    score  = answer
    break
else:
    print("Invaild input!")
 
while True:
 answer = int(input("2.Feeling down depressed, or hopeless :"))
 if answer >= 0 and answer <=3:
    score  += answer
    break
else:
    print("Invaild input!")

while True:
 answer = int(input("3.Trouble falling or staying asleep,or sleeping too much :"))
 if answer >= 0 and answer <=3:
    score  += answer
    break
else:
    print("Invaild input!")

while True:
 answer = int(input("4.Feeling tired or having littli energy :"))
 if answer >= 0 and answer <=3:
    score  += answer
    break
else:
    print("Invaild input!")

while True:
 answer = int(input("5.poor appetite or overeating :"))
 if answer >= 0 and answer <=3:
    score  = answer
    break
else:
    print("Invaild input!")\
    
while True:
 answer = int(input("6.Feeling bad about yourself-or that u are a failure :"))
 if answer >= 0 and answer <=3:
    score  = answer
    break
else:
    print("Invaild input!")\
        
while True:
 answer = int(input("7.Trouble cocentrating on things,like school or work :"))
 if answer >= 0 and answer <=3:
    score  = answer
    break
else:
    print("Invaild input!")

while True:
 answer = int(input("8.Moving or speaking so slowly that other people could notice or being fidgety/restless :"))
 if answer >= 0 and answer <=3:
    score  = answer
    break
else:
    print("Invaild input!")\
        

while True:
 answer = int(input("9.Feelingh nervous,anious,or on edge :"))
 if answer >= 0 and answer <=3:
    score  = answer
    break
else:
    print("Invaild input!")

while True:
 answer = int(input("10.Not being able to stop or control worrying :"))
 if answer >= 0 and answer <=3:
    score  = answer
    break
else:
    print("Invaild input!")


print("\n----")
print("score =",score)
print("------")

if score <= 4:
    print("Normal")

elif score <= 9:
    print("Mild distress")

elif score <=14:
    print("Moderate distress")

elif score <=19:
    print("Moderate-severe distress" )

elif score <=30:
    print("Severe distress")

else:
    print("Invaild Answer!")
