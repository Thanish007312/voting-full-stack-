#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MAX 100

int main() {
    FILE *f1 = fopen("candidates.txt", "r");
    FILE *f2 = fopen("votes.txt", "r");
    char candidates[MAX][100];
    int voteCount[MAX] = {0};
    int n = 0;

    while (fgets(candidates[n], sizeof(candidates[n]), f1)) {
        candidates[n][strcspn(candidates[n], "\n")] = 0; // remove newline
        n++;
    }

    int vote;
    while (fscanf(f2, "%d", &vote) != EOF) {
        if (vote >= 0 && vote < n)
            voteCount[vote]++;
    }

    int max = -1, winner = -1;
    for (int i = 0; i < n; i++) {
        if (voteCount[i] > max) {
            max = voteCount[i];
            winner = i;
        }
    }

    printf("Winner is: %s with %d votes\n", candidates[winner], max);
    fclose(f1);
    fclose(f2);
    return 0;
}