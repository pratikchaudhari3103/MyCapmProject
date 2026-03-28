namespace india.customAspect;

type Gender : String(1) enum {
    male = 'M';
    female = 'F';
    other = 'O';
    noDisclosure= 'N'
}

type Email  : String(255) @assert.format : '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$';

type phoneNumber :String(30) @assert.format : '^(\+\d{1,2}\s?)?\(?\d{3}\)?[\s.-]?\d{3}[\s.-]?\d{4}$';

type AmountType : Decimal(15,2);

aspect Amount {
    CURRENCY_CODE:String(4);
    GROSS_AMOUNT:AmountType;
    NET_AMOUNT:AmountType;
    TAX_AMOUNT:AmountType;
}
