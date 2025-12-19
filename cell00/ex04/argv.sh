#!/bin/bash

if [ $# -eq 0 ]; then
	echo "No arguments supplied"
	exit 0
fi

#--------- loop

i=1
while [ $i -le $# ] && [ $i -le 3 ]; do
	echo "${!i}" #pega o valor da variável cujo nome está em i
	i=$((i + 1)) #incremento
done

#---------- short circuit

#[ $# -ge 1 ] && echo "$1"
#[ $# -ge 2 ] && echo "$2"
#[ $# -ge 3 ] && echo "$3"

