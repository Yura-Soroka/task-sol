create table sesInfoArr ( 
    sessionId char(36) primary key, 
    channelId char(36), 
    companyId char(12), 
    ekbId char(6) 
); 

create table callBotsArr( 
    sessionId char(36), 
    channelId char(36), 
    companyId char(36), 
    botName varchar(20), 
    time bigint, 
    numderBot int, 
    foreign key (sessionId) REFERENCES sesInfoArr(sessionId) 
); 

insert into sesInfoArr (sessionId, channelId, companyId, ekbId) 
values 
('74e40bf0-0fbd-11eb-8dcc-39ce21e9ded5', 'd79ad580-8432-11e8-8ccb-47a5457db1b2', 'i14778026796', '111111'), 
('eeae0530-1067-11eb-a1ba-333704aff6af', '70fff320-42d9-11ea-ac8e-33aee523fe76', 'i14778026796', '222222'), 
('f4465250-1066-11eb-a1ba-333704aff6af', '543ea1f0-81d8-11e8-99e2-75a22f922020', 'i14778026796', '333333'); 

insert into callBotsArr (sessionId, channelId, companyId, botName, time, numderBot) 
values 
('f4465250-1066-11eb-a1ba-333704aff6af', '543ea1f0-81d8-11e8-99e2-75a22f922020', 'i14778026796', 'moneybox', 1602677158, 1), 
('74e40bf0-0fbd-11eb-8dcc-39ce21e9ded5', 'd79ad580-8432-11e8-8ccb-47a5457db1b2', 'i14778026796', 'changecrlim', 1602933008, 2), 
('74e40bf0-0fbd-11eb-8dcc-39ce21e9ded5', 'd79ad580-8432-11e8-8ccb-47a5457db1b2', 'i14778026796', 'changecrlim', 1602930478, 3), 
('eeae0530-1067-11eb-a1ba-333704aff6af', '70fff320-42d9-11ea-ac8e-33aee523fe76', 'i14778026796', 'formcurr', 1602835258, 6), 
('74e40bf0-0fbd-11eb-8dcc-39ce21e9ded5', 'd79ad580-8432-11e8-8ccb-47a5457db1b2', 'i14778026796', 'partpaym', 1602929458, 4), 
('eeae0530-1067-11eb-a1ba-333704aff6af', '70fff320-42d9-11ea-ac8e-33aee523fe76', 'i14778026796', 'mainformcurr', 1602835558, 5); 

select * 
from callBotsArr 
where numderBot > 3 
order by numderBot asc