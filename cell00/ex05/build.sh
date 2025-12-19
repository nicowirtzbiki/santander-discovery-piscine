#!/bin/bash

PREFIX="ex"

if [ $# -eq 0 ]; then
	echo "No arguments supplied"
	exit 0
fi

i=1
while [ $i -le $# ]; do
	mkdir "${PREFIX}${!i}" 
	i=$((i + 1))
done

