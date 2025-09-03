#include <stdio.h>
void main()
{
int hr, min, sec, tsec, rsec;
printf("enter total sec :\t");
scanf("%d",&sec);
hr=tsec/3600;
rsec=tsec%3600;
min=rsec/60;
sec=rsec%60;
printf("hr=%d,min=%d,sec=%d",hr,min,sec);

}
