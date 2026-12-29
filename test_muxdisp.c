#define HOST_TEST
#include "muxdisp.c"
#include <stdio.h>
#include <assert.h>
int main(void){
    unsigned char codes[]={192,130,246,192,192};
    unsigned char six[]={249,164,176,153,146,130};
    int i;
    for(i=0;i<3000;i++){
        int k=i%(SIX?6:5);
        timer0();
        assert(P2==255-(1<<k));
        assert(P0==(SIX?six[k]:codes[k]));
        assert(TH0==252 && TL0==24);
    }
    printf("PASS %d positions, 3000 slots\n",SIX?6:5);
    return 0;
}
